# Presentation PPT Content

## Slide 1: Title

AI Crop Doctor - Smart Agriculture Assistant

## Slide 2: Problem

- Crop disease detection is often delayed.
- Farmers need guidance in local languages.
- Weather changes affect spraying, irrigation, and disease spread.

## Slide 3: Solution

- Upload leaf image.
- AI detects disease and confidence.
- Gemini explains symptoms and reasoning.
- Weather-aware recommendations are personalized.
- Telugu/English voice assistant supports farmers.

## Slide 4: Architecture

React frontend -> FastAPI backend -> PlantVillage model/Gemini/OpenWeather -> Firebase Firestore.

## Slide 5: AI Workflow

Image -> computer vision -> disease class -> confidence -> Gemini explanation -> treatment plan -> weather context -> saved report.

## Slide 6: Computer Vision

- PlantVillage-based disease classes.
- Model wrapper supports TensorFlow, PyTorch, TFLite, or YOLO.
- Bounding boxes support affected-region visualization.

## Slide 7: Recommendation Engine

- Symptoms and causes.
- Organic controls.
- Chemical controls with safety warning.
- Prevention and best practices.

## Slide 8: Farmer Experience

- Mobile-first dashboard.
- Voice input and text-to-speech.
- Telugu and English toggle.
- Saved detection history and crop reports.

## Slide 9: Safety and Limitations

- Confidence scores are shown.
- Model limitations are explained.
- Expert consultation warning is included.

## Slide 10: Future Enhancements

- Train YOLO segmentation on lesion masks.
- District-wise disease outbreak prediction.
- WhatsApp bot integration.
- Offline model for low-connectivity villages.
- Marketplace for local agri suppliers and extension services.
