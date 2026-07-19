from datetime import datetime
from typing import List, Optional

from pydantic import BaseModel


class WeatherRequest(BaseModel):
    user_id: Optional[str] = None
    lat: float
    lon: float
    crop: str = "general"
    language: str = "en"


class WeatherAdvisory(BaseModel):
    location_name: str
    temperature_c: float
    humidity: int
    rainfall_mm: float
    wind_speed_mps: float
    alerts: List[str]
    irrigation_advice: str
    crop_specific_guidance: List[str]
    generated_at: datetime
