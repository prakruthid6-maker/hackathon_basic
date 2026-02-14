from fastapi import FastAPI, Depends, HTTPException, status
from dotenv import load_dotenv

load_dotenv()
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from datetime import timedelta
from typing import List

from database import engine, get_db, Base
from models import User, JournalEntry
from schemas import UserCreate, User as UserSchema, Token, JournalEntryCreate, JournalEntry as JournalEntrySchema
import crud
import auth

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Aura API")

# Setup CORS (important for React frontend integration later)
from fastapi.middleware.cors import CORSMiddleware
origins = [
    "http://localhost:5173", # Vite dev server default port
    "http://127.0.0.1:5173",
    "http://localhost:3000",
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/register", response_model=UserSchema)
def register(user: UserCreate, db: Session = Depends(get_db)):
    db_user = crud.get_user_by_email(db, email=user.email)
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    db_user_username = crud.get_user_by_username(db, username=user.username)
    if db_user_username:
        raise HTTPException(status_code=400, detail="Username already taken")
        
    return crud.create_user(db=db, user=user)

@app.post("/token", response_model=Token)
async def login_for_access_token(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = crud.get_user_by_username(db, username=form_data.username)
    if not user:
        user = crud.get_user_by_email(db, email=form_data.username)
    
    if not user or not auth.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token_expires = timedelta(minutes=auth.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = auth.create_access_token(
        data={"sub": user.username}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

@app.post("/entries", response_model=JournalEntrySchema)
def create_entry(entry: JournalEntryCreate, db: Session = Depends(get_db), current_user: User = Depends(auth.get_current_user)):
    return crud.create_journal_entry(db=db, entry=entry, user_id=current_user.id)

@app.get("/entries", response_model=List[JournalEntrySchema])
def read_entries(db: Session = Depends(get_db), current_user: User = Depends(auth.get_current_user)):
    return crud.get_user_entries(db=db, user_id=current_user.id)

@app.delete("/entries")
def delete_entries(db: Session = Depends(get_db), current_user: User = Depends(auth.get_current_user)):
    crud.delete_user_entries(db=db, user_id=current_user.id)
    return {"msg": "All entries deleted successfully"}

@app.get("/stats")
def get_stats(db: Session = Depends(get_db), current_user: User = Depends(auth.get_current_user)):
    entries = crud.get_user_entries(db=db, user_id=current_user.id)
    # Return simple stats for charts
    moods = [e.mood_score for e in entries]
    dates = [e.created_at.strftime("%Y-%m-%d") for e in entries]
    return {"moods": moods, "dates": dates}

# Include Chat Router
from chat_service import router as chat_router
app.include_router(chat_router)
