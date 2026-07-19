from functools import lru_cache
from typing import List

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "AI Crop Doctor"
    environment: str = "development"
    cors_origins: str = "http://localhost:5173"
    gemini_api_key: str | None = None
    openweather_api_key: str | None = None
    firebase_project_id: str | None = None
    firebase_credentials_json: str | None = None
    model_path: str = "app/models/plant_disease_model.tflite"
    advisory_temperature_threshold_c: float = 34.0
    min_confidence_for_action: float = 0.68

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

    @property
    def cors_origin_list(self) -> List[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
