# API Documentation

Base URL: `http://localhost:8000/api`

## GET `/health`

Returns service status.

## POST `/detect-disease`

Multipart form data:

- `file`: crop leaf image.
- `crop`: crop name or `auto`.
- `user_id`: optional Firebase uid.
- `language`: `en` or `te`.

Response includes disease name, confidence, health score, risk level, symptoms, causes, affected regions, Gemini explanation, limitations, and recommendation.

## POST `/weather-advisory`

JSON body:

```json
{
  "user_id": "demo-farmer",
  "lat": 17.385,
  "lon": 78.4867,
  "crop": "Tomato",
  "language": "en"
}
```

Returns temperature, humidity, rainfall, alerts, irrigation advice, and crop-specific guidance.

## POST `/identify-pest`

Multipart form data:

- `file`: insect image.
- `crop`: crop name.
- `user_id`: optional Firebase uid.
- `language`: `en` or `te`.

Returns likely pest, confidence, reasoning, control measures, and limitations.

## POST `/chat`

JSON body:

```json
{
  "user_id": "demo-farmer",
  "message": "How should I manage whitefly in cotton?",
  "crop": "Cotton",
  "language": "en"
}
```

Returns AI farming answer, suggested actions, and limitations.

## GET `/history?user_id=demo-farmer`

Returns saved disease detection reports.
