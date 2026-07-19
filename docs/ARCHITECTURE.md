# System Architecture

```mermaid
flowchart TD
  Farmer[Farmer Mobile Browser] --> React[React + Tailwind Frontend]
  React --> Auth[Firebase Authentication]
  React --> API[FastAPI Backend]
  API --> CV[PlantVillage Disease Model / Demo Detector]
  API --> Gemini[Gemini Vision + Gemini Chat]
  API --> Weather[OpenWeather API]
  API --> Firestore[(Firebase Firestore)]
  CV --> Explain[AI Explanation Engine]
  Gemini --> Explain
  Weather --> Explain
  Explain --> Reco[Treatment + Weather-Aware Recommendation]
  Reco --> Firestore
  Reco --> React
  React --> Voice[Browser Speech-to-Text + Text-to-Speech]
```

## Components

- Frontend: React Router pages, Tailwind responsive UI, Framer Motion animations, voice controls, Firebase auth context.
- Backend: FastAPI REST API, Gemini service, weather service, disease detector wrapper, Firebase repository.
- AI layer: production hook for TensorFlow/PyTorch/TFLite PlantVillage model plus Gemini Vision explanation.
- Persistence: Firestore collections for users, detections, reports, weather snapshots, recommendations, and notifications.
- Deployment: Vercel for frontend, Render for backend.

## Production Model Path

The backend currently includes a deterministic demo detector so judges can run the app without a large model file. Replace `DiseaseDetector.predict` with TensorFlow Lite, TensorFlow SavedModel, PyTorch, or YOLO inference using the same response schema.
