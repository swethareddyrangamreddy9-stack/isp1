# AI Crop Doctor Backend

FastAPI service for crop disease detection, Gemini-powered explanations, weather-aware advisory, chat, and Firestore persistence.

## Run locally

```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload
```

The service works in demo mode without API keys. Add `GEMINI_API_KEY`, `OPENWEATHER_API_KEY`, and `FIREBASE_CREDENTIALS_JSON` for production integrations.
