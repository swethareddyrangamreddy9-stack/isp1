# Firestore Database Schema

## Users

```json
{
  "uid": "firebase-auth-uid",
  "name": "Farmer name",
  "phone": "+91...",
  "preferredLanguage": "en|te",
  "district": "Nizamabad",
  "createdAt": "timestamp"
}
```

## DetectionHistory

```json
{
  "id": "uuid",
  "user_id": "firebase-auth-uid",
  "crop": "Tomato",
  "disease_name": "Tomato Early Blight",
  "confidence": 0.84,
  "health_score": 54,
  "risk_level": "High",
  "symptoms": ["Dark concentric rings"],
  "causes": ["Alternaria solani fungus"],
  "affected_regions": [{"x": 0.22, "y": 0.18, "width": 0.42, "height": 0.36, "label": "suspected lesion cluster", "score": 0.79}],
  "explanation": "Gemini-generated reasoning",
  "limitations": ["Image-only diagnosis can confuse nutrient deficiency..."],
  "recommendation": {},
  "created_at": "timestamp"
}
```

## CropReports

Stores the finalized advisory report, disease comparison outputs, pest identification result, health score, and follow-up observations.

## WeatherData

```json
{
  "user_id": "firebase-auth-uid",
  "crop": "Rice",
  "location_name": "Hyderabad",
  "temperature_c": 31.5,
  "humidity": 72,
  "rainfall_mm": 2.4,
  "alerts": ["High humidity can increase fungal disease pressure."],
  "irrigation_advice": "Maintain normal irrigation schedule...",
  "generated_at": "timestamp"
}
```

## Recommendations

Stores chatbot answers, treatment plans, weather-aware guidance, reasoning, and limitations.

## Notifications

```json
{
  "user_id": "firebase-auth-uid",
  "type": "weather|disease|reminder",
  "title": "Rainfall alert",
  "message": "Delay spraying for 24 hours.",
  "read": false,
  "created_at": "timestamp"
}
```
