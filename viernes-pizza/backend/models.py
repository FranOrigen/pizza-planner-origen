from sqlalchemy import Boolean, Column, ForeignKey, Integer, String, Date
from sqlalchemy.orm import relationship
from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    password_hash = Column(String)
    role = Column(String)  # 'admin' or 'user'

    events_created = relationship("Event", back_populates="creator")
    proposals = relationship("Proposal", back_populates="user")
    registrations = relationship("Registration", back_populates="user")

class Event(Base):
    __tablename__ = "events"

    id = Column(Integer, primary_key=True, index=True)
    date = Column(Date)
    created_by_admin_id = Column(Integer, ForeignKey("users.id"))
    is_active = Column(Boolean, default=True)

    creator = relationship("User", back_populates="events_created")
    proposals = relationship("Proposal", back_populates="event")
    registrations = relationship("Registration", back_populates="event")

class Proposal(Base):
    __tablename__ = "proposals"

    id = Column(Integer, primary_key=True, index=True)
    event_id = Column(Integer, ForeignKey("events.id"))
    user_id = Column(Integer, ForeignKey("users.id"))
    description = Column(String)
    type = Column(String)  # 'activity' or 'pizza'

    event = relationship("Event", back_populates="proposals")
    user = relationship("User", back_populates="proposals")

class Registration(Base):
    __tablename__ = "registrations"

    id = Column(Integer, primary_key=True, index=True)
    event_id = Column(Integer, ForeignKey("events.id"))
    user_id = Column(Integer, ForeignKey("users.id"))
    selected_pizza = Column(String, nullable=True)
    selected_activity = Column(String, nullable=True)

    event = relationship("Event", back_populates="registrations")
    user = relationship("User", back_populates="registrations")
