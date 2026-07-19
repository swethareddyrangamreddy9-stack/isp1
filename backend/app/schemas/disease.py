from datetime import datetime
from typing import List, Optional

from pydantic import BaseModel, Field


class BoundingBox(BaseModel):
    x: float = Field(ge=0, le=1)
    y: float = Field(ge=0, le=1)
    width: float = Field(gt=0, le=1)
    height: float = Field(gt=0, le=1)
    label: str
    score: float = Field(ge=0, le=1)


class Recommendation(BaseModel):
    title: str
    reasoning: str
    organic: List[str]
    chemical: List[str]
    prevention: List[str]
    best_practices: List[str]


class DiseaseDetectionResult(BaseModel):
    id: str
    user_id: Optional[str] = None
    crop: str
    disease_name: str
    confidence: float = Field(ge=0, le=1)
    health_score: int = Field(ge=0, le=100)
    risk_level: str
    symptoms: List[str]
    causes: List[str]
    affected_regions: List[BoundingBox]
    explanation: str
    limitations: List[str]
    recommendation: Recommendation
    language: str = "en"
    created_at: datetime


class ChatMessage(BaseModel):
    user_id: Optional[str] = None
    message: str
    crop: Optional[str] = None
    language: str = "en"


class ChatResponse(BaseModel):
    answer: str
    suggested_actions: List[str]
    limitations: List[str]
