# Deployment Guide

## Backend on Render

1. Push the repository to GitHub.
2. Create a new Render Web Service.
3. Root directory: `backend`.
4. Build command: `pip install -r requirements.txt`.
5. Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`.
6. Add environment variables from `backend/.env.example`.

## Frontend on Vercel

1. Import the same GitHub repository into Vercel.
2. Root directory: `frontend`.
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. Add `VITE_API_BASE_URL` with your Render backend URL plus `/api`.
6. Add Firebase web app environment variables.

## Firebase

1. Create a Firebase project.
2. Enable Email/Password Authentication.
3. Create Firestore in production mode.
4. Add Firestore security rules based on `request.auth.uid`.
5. Create a service account and place its JSON in `FIREBASE_CREDENTIALS_JSON` for the backend.

## API Keys

- `GEMINI_API_KEY`: Gemini Vision and chatbot reasoning.
- `OPENWEATHER_API_KEY`: live weather advisory.
- Firebase web keys: frontend authentication.
- Firebase service account JSON: backend Firestore persistence.
