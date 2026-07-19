from typing import Optional

import google.generativeai as genai

from app.core.config import get_settings


class GeminiService:
    def __init__(self) -> None:
        self.settings = get_settings()
        if self.settings.gemini_api_key:
            genai.configure(api_key=self.settings.gemini_api_key)

    async def vision_explanation(self, image_bytes: bytes, disease_name: str, language: str = "en") -> str:
        if not self.settings.gemini_api_key:
            return (
                f"Gemini Vision demo explanation: visible symptoms resemble {disease_name}. "
                "In production this endpoint sends the image to Gemini for multi-modal reasoning."
            )
        model = genai.GenerativeModel("gemini-1.5-flash")
        prompt = (
            "You are an agriculture assistant for Indian farmers. Explain the likely crop disease, "
            "visible symptoms, uncertainty, and safe next steps. Keep it concise. "
            f"Language: {language}. Candidate disease: {disease_name}."
        )
        response = model.generate_content([
            prompt,
            {"mime_type": "image/jpeg", "data": image_bytes},
        ])
        return response.text

    async def chat(self, message: str, crop: Optional[str], language: str = "en") -> str:
        if not self.settings.gemini_api_key:
            crop_hint = f" for {crop}" if crop else ""
            return (
                f"Demo advisory{crop_hint}: inspect symptoms, avoid unnecessary spraying, "
                "use local extension recommendations, and track weather before irrigation."
            )
        model = genai.GenerativeModel("gemini-1.5-flash")
        response = model.generate_content(
            "Answer as a practical farming advisor in India. Include reasoning, safe limits, "
            f"and respond in {'Telugu' if language == 'te' else 'English'}. Crop: {crop or 'unknown'}. Question: {message}"
        )
        return response.text


gemini_service = GeminiService()
