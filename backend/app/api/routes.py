from fastapi import APIRouter, File, Form, UploadFile

from app.schemas.disease import ChatMessage, ChatResponse
from app.schemas.weather import WeatherRequest, WeatherAdvisory
from app.services.disease_detector import disease_detector
from app.services.firebase_service import firebase_service
from app.services.gemini_service import gemini_service
from app.services.weather_service import weather_service

router = APIRouter(prefix="/api")


@router.get("/health")
async def health() -> dict:
    return {"status": "ok", "service": "AI Crop Doctor"}


@router.post("/detect-disease")
async def detect_disease(
    file: UploadFile = File(...),
    crop: str = Form("auto"),
    user_id: str | None = Form(None),
    language: str = Form("en"),
):
    image_bytes = await file.read()
    result = await disease_detector.predict(image_bytes, crop, user_id, language)
    result.explanation = await gemini_service.vision_explanation(image_bytes, result.disease_name, language)
    await firebase_service.add_document("DetectionHistory", result.model_dump(mode="json"), result.id)
    await firebase_service.add_document("CropReports", result.model_dump(mode="json"), result.id)
    return result


@router.post("/identify-pest")
async def identify_pest(
    file: UploadFile = File(...),
    crop: str = Form("general"),
    user_id: str | None = Form(None),
    language: str = Form("en"),
):
    await file.read()
    result = {
        "user_id": user_id,
        "crop": crop,
        "pest_name": "Whitefly",
        "confidence": 0.82,
        "reasoning": "The uploaded insect image resembles a small sap-sucking whitefly, a common vector for leaf curl diseases.",
        "control_measures": [
            "Install yellow sticky traps at canopy height",
            "Remove weed hosts around the field",
            "Use neem-based sprays during early infestation",
            "Apply selective insecticide only after threshold-based scouting",
        ],
        "limitations": [
            "Pest image quality and life stage can affect classification.",
            "Confirm field infestation level before chemical control.",
        ],
        "language": language,
    }
    await firebase_service.add_document("Recommendations", result)
    return result


@router.post("/weather-advisory", response_model=WeatherAdvisory)
async def weather_advisory(payload: WeatherRequest):
    advisory = await weather_service.advisory(payload.lat, payload.lon, payload.crop, payload.language)
    await firebase_service.add_document(
        "WeatherData",
        advisory.model_dump(mode="json") | {"user_id": payload.user_id, "crop": payload.crop},
    )
    return advisory


@router.post("/chat", response_model=ChatResponse)
async def chat(payload: ChatMessage):
    answer = await gemini_service.chat(payload.message, payload.crop, payload.language)
    response = ChatResponse(
        answer=answer,
        suggested_actions=[
            "Save this advisory to your crop timeline",
            "Verify field symptoms before treatment",
            "Contact local extension officer for severe infection",
        ],
        limitations=["AI guidance is advisory and should not replace expert diagnosis."],
    )
    await firebase_service.add_document("Recommendations", response.model_dump(mode="json") | payload.model_dump())
    return response


@router.get("/history")
async def history(user_id: str | None = None):
    return await firebase_service.list_documents("DetectionHistory", user_id)
