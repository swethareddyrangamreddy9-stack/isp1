# AI Crop Doctor - Smart Agriculture Assistant

AI Crop Doctor is a competition-ready agriculture platform for Indian farmers. It combines crop leaf image diagnosis, Gemini-powered disease reasoning, treatment recommendations, weather-aware farm guidance, Telugu/English language support, voice interaction, Firebase Authentication, and Firestore-backed farmer records.

## Highlights

- Image-based crop disease detection with confidence score, health score, visible symptoms, affected-region metadata, and limitations.
- Gemini Vision explanation flow for disease reasoning and safe next steps.
- Organic and chemical treatment recommendations with prevention methods.
- Weather-aware irrigation, rainfall, heat stress, and disease-pressure alerts.
- AI farming chatbot with voice input and text-to-speech output.
- Mobile-first React UI with Telugu and English toggle.
- Firebase Auth and Firestore-ready persistence with demo fallback mode.

## Repository Structure

```text
ai-crop-doctor/
  backend/                 FastAPI API, AI services, Firebase adapter
  frontend/                React, Tailwind, Framer Motion app
  docs/                    Architecture, schema, API, deployment, PPT, demo script
  render.yaml              Render backend deployment template
  vercel.json              Vercel frontend routing template
```

## Local Quick Start

Backend:

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload
```

Frontend:

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

Open `http://localhost:5173`. The app works in demo mode without keys. Add Gemini, OpenWeather, and Firebase credentials for production.

## AI Workflow

User uploads crop image -> FastAPI validates image -> disease detector generates label, confidence, health score, and affected-region metadata -> Gemini Vision explains the visual reasoning -> recommendation engine adds treatment and prevention -> weather service adds farm-context advice -> report is stored in Firestore -> farmer sees result in Telugu or English and can listen with text-to-speech.

## Important Safety Note

The system is advisory. It explains confidence and limitations and warns farmers to consult local agriculture experts before applying chemical treatment.
