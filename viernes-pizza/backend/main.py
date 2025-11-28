from fastapi import FastAPI, Depends, HTTPException, status, Request
from fastapi.middleware.cors import CORSMiddleware
from starlette.middleware.sessions import SessionMiddleware
from sqlalchemy.orm import Session
from datetime import date, timedelta
from typing import List
import models, schemas, database
import hashlib

# Database init
models.Base.metadata.create_all(bind=database.engine)

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origin_regex=r"http://localhost:\d+",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Session Middleware for basic session management
app.add_middleware(
    SessionMiddleware, 
    secret_key="supersecretkey",
    same_site="lax",
    https_only=False
)

def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

def verify_password(plain_password, hashed_password):
    return hashlib.sha256(plain_password.encode()).hexdigest() == hashed_password

def get_password_hash(password):
    return hashlib.sha256(password.encode()).hexdigest()

# Seed Data
def seed_data(db: Session):
    if not db.query(models.User).filter(models.User.username == "admin").first():
        admin = models.User(username="admin", password_hash=get_password_hash("admin123"), role="admin")
        db.add(admin)
        
    if not db.query(models.User).filter(models.User.username == "user").first():
        user = models.User(username="user", password_hash=get_password_hash("user123"), role="user")
        db.add(user)
    
    db.commit()

    # Create 2 events if none exist
    if db.query(models.Event).count() == 0:
        admin = db.query(models.User).filter(models.User.username == "admin").first()
        # Next Friday
        today = date.today()
        friday = today + timedelta((4 - today.weekday()) % 7)
        if friday == today:
            friday += timedelta(days=7)
        
        event1 = models.Event(date=friday, created_by_admin_id=admin.id)
        event2 = models.Event(date=friday + timedelta(days=7), created_by_admin_id=admin.id)
        
        db.add(event1)
        db.add(event2)
        db.commit()
        
        # Add some proposals
        p1 = models.Proposal(event_id=event1.id, user_id=admin.id, description="Pepperoni", type="pizza")
        p2 = models.Proposal(event_id=event1.id, user_id=admin.id, description="Karaoke", type="activity")
        db.add(p1)
        db.add(p2)
        db.commit()

@app.on_event("startup")
def startup_event():
    db = database.SessionLocal()
    seed_data(db)
    db.close()

# Auth
@app.post("/auth/login", response_model=schemas.User)
def login(login_req: schemas.LoginRequest, request: Request, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.username == login_req.username).first()
    if not user or not verify_password(login_req.password, user.password_hash):
        raise HTTPException(status_code=400, detail="Incorrect username or password")
    
    request.session["user_id"] = user.id
    return user

@app.post("/auth/logout")
def logout(request: Request):
    request.session.clear()
    return {"message": "Logged out"}

def get_current_user(request: Request, db: Session = Depends(get_db)):
    user_id = request.session.get("user_id")
    if not user_id:
        raise HTTPException(status_code=401, detail="Not authenticated")
    user = db.query(models.User).filter(models.User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=401, detail="User not found")
    return user

# Events
@app.get("/events", response_model=List[schemas.Event])
def get_events(db: Session = Depends(get_db)):
    return db.query(models.Event).order_by(models.Event.date).all()

@app.get("/events/{event_id}", response_model=schemas.Event)
def get_event(event_id: int, db: Session = Depends(get_db)):
    event = db.query(models.Event).filter(models.Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    return event

@app.post("/events", response_model=schemas.Event)
def create_event(event: schemas.EventCreate, current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Only admins can create events")
    
    if event.date.weekday() != 4: # 4 is Friday
        raise HTTPException(status_code=400, detail="Event date must be a Friday")
        
    new_event = models.Event(date=event.date, created_by_admin_id=current_user.id)
    db.add(new_event)
    db.commit()
    db.refresh(new_event)
    return new_event

@app.post("/events/{event_id}/proposals", response_model=schemas.Proposal)
def add_proposal(event_id: int, proposal: schemas.ProposalCreate, current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    if not proposal.description.strip():
        raise HTTPException(status_code=400, detail="Description cannot be empty")
        
    new_proposal = models.Proposal(
        event_id=event_id,
        user_id=current_user.id,
        description=proposal.description,
        type=proposal.type
    )
    db.add(new_proposal)
    db.commit()
    db.refresh(new_proposal)
    return new_proposal

@app.post("/events/{event_id}/register", response_model=schemas.Registration)
def register_to_event(event_id: int, registration: schemas.RegistrationCreate, current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    existing = db.query(models.Registration).filter(
        models.Registration.event_id == event_id,
        models.Registration.user_id == current_user.id
    ).first()
    
    if existing:
        raise HTTPException(status_code=400, detail="User already registered for this event")
        
    new_reg = models.Registration(
        event_id=event_id,
        user_id=current_user.id,
        selected_pizza=registration.selected_pizza,
        selected_activity=registration.selected_activity
    )
    db.add(new_reg)
    db.commit()
    db.refresh(new_reg)
    return new_reg

@app.put("/events/{event_id}/register", response_model=schemas.Registration)
def update_registration(event_id: int, registration: schemas.RegistrationCreate, current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    existing = db.query(models.Registration).filter(
        models.Registration.event_id == event_id,
        models.Registration.user_id == current_user.id
    ).first()
    
    if not existing:
        raise HTTPException(status_code=404, detail="Registration not found")
        
    existing.selected_pizza = registration.selected_pizza
    existing.selected_activity = registration.selected_activity
    db.commit()
    db.refresh(existing)
    return existing

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

