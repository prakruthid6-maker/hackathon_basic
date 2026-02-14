from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from database import Base
from datetime import datetime

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)

    entries = relationship("JournalEntry", back_populates="owner", cascade="all, delete-orphan")

class JournalEntry(Base):
    __tablename__ = "journal_entries"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    content = Column(Text)
    mood_score = Column(Integer)  # 1-10 scale
    sentiment = Column(String)    # positive, negative, neutral
    emotion = Column(String)      # stress, anxiety, happy, calm, etc.
    suggestion = Column(Text)     # AI generated suggestion
    created_at = Column(DateTime, default=datetime.utcnow)

    owner = relationship("User", back_populates="entries")
