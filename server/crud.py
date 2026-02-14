from sqlalchemy.orm import Session
from models import User, JournalEntry
from schemas import UserCreate, JournalEntryCreate
from auth import get_password_hash
from ai_service import analyze_mood
from datetime import datetime

def get_user_by_email(db: Session, email: str):
    return db.query(User).filter(User.email == email).first()

def get_user_by_username(db: Session, username: str):
    return db.query(User).filter(User.username == username).first()

def create_user(db: Session, user: UserCreate):
    hashed_password = get_password_hash(user.password)
    db_user = User(email=user.email, username=user.username, hashed_password=hashed_password)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

def create_journal_entry(db: Session, entry: JournalEntryCreate, user_id: int):
    # Analyze sentiment first
    analysis = analyze_mood(entry.content)
    
    db_entry = JournalEntry(
        content=entry.content,
        user_id=user_id,
        mood_score=analysis.get("mood_score", 5),
        sentiment=analysis.get("sentiment", "neutral"),
        emotion=analysis.get("emotion", "calm"),
        suggestion=analysis.get("suggestion", "Take a moment to breathe.")
    )
    db.add(db_entry)
    db.commit()
    db.refresh(db_entry)
    return db_entry

def get_user_entries(db: Session, user_id: int):
    return db.query(JournalEntry).filter(JournalEntry.user_id == user_id).order_by(JournalEntry.created_at.desc()).all()

def delete_user_entries(db: Session, user_id: int):
    db.query(JournalEntry).filter(JournalEntry.user_id == user_id).delete()
    db.commit()
