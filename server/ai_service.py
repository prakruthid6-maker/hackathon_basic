import google.generativeai as genai
import os
import json
from dotenv import load_dotenv

load_dotenv()

# Initialize Gemini API
# NOTE: User should update .env with GEMINI_API_KEY
# For now, we'll try to use an environment variable or a placeholder if not found.
# In a real collaborative scenario, the user would provide the key.
genai.configure(api_key=os.getenv("GEMINI_API_KEY", ""))

model = genai.GenerativeModel('gemini-1.5-flash')

def analyze_mood(text: str):
    """
    Analyzes the journal entry text using Gemini API to extract sentiment, emotion, mood score, and suggestions.
    Input: User's journal text.
    Output: JSON object with sentiment, emotion, mood_score (1-10), and suggestions.
    """
    prompt = f"""
    Analyze the following journal entry written by a student.
    Return a ONLY valid JSON response with the following keys:
    - "sentiment": "positive", "negative", or "neutral"
    - "emotion": One word describing the primary emotion (e.g., "stress", "anxiety", "happy", "calm", "sad", "focused", "overwhelmed", "burnout")
    - "mood_score": An integer from 1 (very bad) to 10 (very good).
    - "bot_response": A short, empathetic, conversational response to the student (max 2 sentences). specific to their situation.
    - "recommendation": A dictionary with:
        - "type": One of "music", "breathing", "counselor", "general"
        - "content": A very short title/label for the recommendation.
        - "link": A relevant YouTube URL for music/breathing (e.g. lofi for focus, box breathing for stress) or None.

    Journal Entry: "{text}"
    """

    try:
        response = model.generate_content(prompt)
        result_text = response.text.strip()
        # Clean up json markdown
        if result_text.startswith("```json"):
            result_text = result_text[7:]
        if result_text.endswith("```"):
            result_text = result_text[:-3]
        
        data = json.loads(result_text)
        
        # We need to preserve the complex recommendation structure within the 'suggestion' text field
        # We will wrap everything including the conversational response into the stored suggestion
        # so the frontend can parse it all.
        
        combined_suggestion = {
            "bot_response": data.get("bot_response", "Thank you for sharing."),
            "recommendation": data.get("recommendation", {})
        }
        
        return {
            "sentiment": data.get("sentiment", "neutral"),
            "emotion": data.get("emotion", "unknown"),
            "mood_score": data.get("mood_score", 5),
            "suggestion": json.dumps(combined_suggestion) 
        }
    except Exception as e:
        print(f"Error analyzing mood: {e}")
        return {
            "sentiment": "neutral",
            "emotion": "unknown",
            "mood_score": 5,
            "suggestion": json.dumps({"type": "general", "content": "Take a deep breath."})
        }
