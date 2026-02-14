# Aura: The Student Mental Health Guardian

## 🚀 Setup Instructions

### 1. Backend Setup (FastAPI)

1. Navigate to the `server` directory:
   ```bash
   cd server
   ```
2. create a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Create a `.env` file and add your Gemini API Key:
   ```bash
   cp .env.example .env
   # Edit .env and paste your key
   ```
5. Run the server:
   ```bash
   uvicorn main:app --reload
   ```
   The backend will run at `http://localhost:8000`.

### 2. Frontend Setup (React + Vite)

1. Open a new terminal and navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies (if not already done):
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   The frontend will run at `http://localhost:5173`.

## 🌟 Features

- **Mood Tracking**: Logs your daily mood and visualizes trends.
- **AI Journaling**: Analyzes your entries to detect emotions.
- **Stress Alerts**: Warns you if high stress is detected.
- **Suggestions**: Provides tailored advice (music, breathing exercises).
- **Privacy First**: Data stored locally/securely.

## 🛠 Tech Stack

- **Frontend**: React, Tailwind CSS, Framer Motion, Chart.js
- **Backend**: FastAPI, SQLite, SQLAlchemy
- **AI**: Google Gemini API
