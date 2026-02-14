from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
import os
from typing import List
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

# Configure Gemini
api_key = os.getenv("GEMINI_API_KEY")
if not api_key:
    raise ValueError("GEMINI_API_KEY not found in .env file")

genai.configure(api_key=api_key)

# Using gemini-pro for stability
model = genai.GenerativeModel('gemini-pro')

router = APIRouter()

# Chat History in-memory for simplicity (In prod, use DB/Redis)
chat_history = [] 

class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    response: str

@router.post("/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    global chat_history
    try:
        user_msg = request.message
        
        # Construct prompt with history for context
        prompt = "You are 'Aura', a compassionate and empathetic mental health companion for students. " \
                 "Keep responses short (max 2-3 sentences), warm, and supportive. " \
                 "If the user seems in crisis, suggest professional help. \n\n"
        
        # Add a bit of recent context (last 3 turns)
        for msg in chat_history[-6:]: 
            prompt += f"{msg['role']}: {msg['content']}\n"
        
        prompt += f"User: {user_msg}\nAura:"

        response = model.generate_content(prompt)
        bot_reply = response.text.strip()
        
        # Update history
        chat_history.append({"role": "User", "content": user_msg})
        chat_history.append({"role": "Aura", "content": bot_reply})
        
        # Keep history manageable
        if len(chat_history) > 20:
            chat_history = chat_history[-20:]

        return {"response": bot_reply}
    
    except Exception as e:
        import traceback
        traceback.print_exc()
        print(f"Chat Error: {e}")
        return {"response": "I'm having a little trouble thinking right now, but I'm here for you. (Check backend logs for API error)"}
