from pydantic import BaseModel
from typing import List, Optional
from datetime import date

class UserBase(BaseModel):
    username: str

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    role: str

    class Config:
        orm_mode = True

class ProposalBase(BaseModel):
    description: str
    type: str

class ProposalCreate(ProposalBase):
    pass

class Proposal(ProposalBase):
    id: int
    event_id: int
    user_id: int
    user: Optional[User] = None

    class Config:
        orm_mode = True

class RegistrationBase(BaseModel):
    selected_pizza: Optional[str] = None
    selected_activity: Optional[str] = None

class RegistrationCreate(RegistrationBase):
    pass

class Registration(RegistrationBase):
    id: int
    event_id: int
    user_id: int
    user: Optional[User] = None

    class Config:
        orm_mode = True

class EventBase(BaseModel):
    date: date

class EventCreate(EventBase):
    pass

class Event(EventBase):
    id: int
    created_by_admin_id: int
    is_active: bool
    proposals: List[Proposal] = []
    registrations: List[Registration] = []

    class Config:
        orm_mode = True

class LoginRequest(BaseModel):
    username: str
    password: str
