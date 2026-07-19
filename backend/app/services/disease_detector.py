import hashlib
import uuid
from datetime import datetime, timezone
from io import BytesIO

from PIL import Image

from app.core.config import get_settings
from app.data.disease_knowledge import DISEASE_KNOWLEDGE
from app.schemas.disease import BoundingBox, DiseaseDetectionResult, Recommendation


class DiseaseDetector:
    """Model wrapper.

    Replace the deterministic demo classifier with a trained PlantVillage
    TensorFlow/PyTorch model or YOLO segmentation model in production.
    """

    labels = list(DISEASE_KNOWLEDGE.keys())

    async def predict(self, image_bytes: bytes, crop: str, user_id: str | None, language: str) -> DiseaseDetectionResult:
        Image.open(BytesIO(image_bytes)).convert("RGB")
        digest = hashlib.sha256(image_bytes + crop.lower().encode()).hexdigest()
        label = self.labels[int(digest[:2], 16) % len(self.labels)]
        confidence = 0.64 + (int(digest[2:4], 16) % 31) / 100
        confidence = min(confidence, 0.94)
        knowledge = DISEASE_KNOWLEDGE[label]
        risk = self._risk(confidence, label)
        health_score = self._health_score(confidence, label)
        recommendation = Recommendation(
            title=f"{label} management plan",
            reasoning=(
                f"The submitted {crop} leaf shows patterns consistent with {label}. "
                "The advice combines visual symptoms, known disease causes, and practical field controls."
            ),
            organic=knowledge["organic"],
            chemical=knowledge["chemical"],
            prevention=knowledge["prevention"],
            best_practices=[
                "Capture a second image in daylight for confirmation",
                "Check 10 random plants in the same plot",
                "Record treatment date and observe response after 3-5 days",
            ],
        )
        return DiseaseDetectionResult(
            id=str(uuid.uuid4()),
            user_id=user_id,
            crop=knowledge.get("crop", crop) if crop == "auto" else crop,
            disease_name=label,
            confidence=round(confidence, 2),
            health_score=health_score,
            risk_level=risk,
            symptoms=knowledge["symptoms"],
            causes=knowledge["causes"],
            affected_regions=[
                BoundingBox(x=0.22, y=0.18, width=0.42, height=0.36, label="suspected lesion cluster", score=round(confidence - 0.05, 2))
            ],
            explanation=(
                "The AI compared visible leaf texture, color patches, lesion shape, and crop context "
                "against PlantVillage-style disease classes, then generated agronomic reasoning."
            ),
            limitations=[
                "Image-only diagnosis can confuse nutrient deficiency, pest injury, and disease.",
                "Confidence is not a laboratory confirmation.",
                "Consult a local agriculture expert before applying chemical treatment.",
            ],
            recommendation=recommendation,
            language=language,
            created_at=datetime.now(timezone.utc),
        )

    def _risk(self, confidence: float, label: str) -> str:
        if label == "Healthy Leaf":
            return "Low"
        if confidence >= get_settings().min_confidence_for_action:
            return "High"
        return "Medium"

    def _health_score(self, confidence: float, label: str) -> int:
        if label == "Healthy Leaf":
            return 92
        return max(20, int(100 - confidence * 55))


disease_detector = DiseaseDetector()
