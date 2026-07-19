from datetime import datetime, timezone

import httpx

from app.core.config import get_settings
from app.schemas.weather import WeatherAdvisory


class WeatherService:
    async def advisory(self, lat: float, lon: float, crop: str, language: str) -> WeatherAdvisory:
        settings = get_settings()
        data = await self._fetch(lat, lon)
        temp = data["temperature_c"]
        rainfall = data["rainfall_mm"]
        alerts: list[str] = []
        if temp >= settings.advisory_temperature_threshold_c:
            alerts.append("Heat stress risk: irrigate early morning or evening and use mulching.")
        if rainfall > 12:
            alerts.append("Rainfall alert: delay spraying and improve drainage.")
        if data["humidity"] > 80:
            alerts.append("High humidity can increase fungal disease pressure.")
        return WeatherAdvisory(
            location_name=data["location_name"],
            temperature_c=temp,
            humidity=data["humidity"],
            rainfall_mm=rainfall,
            wind_speed_mps=data["wind_speed_mps"],
            alerts=alerts or ["No severe weather warning for the current conditions."],
            irrigation_advice=self._irrigation(temp, rainfall, crop),
            crop_specific_guidance=[
                f"Scout {crop} leaves after humid or rainy periods.",
                "Avoid fertilizer application immediately before heavy rain.",
                "Schedule pesticide sprays only when wind is low and no rain is expected.",
            ],
            generated_at=datetime.now(timezone.utc),
        )

    async def _fetch(self, lat: float, lon: float) -> dict:
        key = get_settings().openweather_api_key
        if not key:
            return {
                "location_name": "Demo farm location",
                "temperature_c": 31.5,
                "humidity": 72,
                "rainfall_mm": 2.4,
                "wind_speed_mps": 3.1,
            }
        url = "https://api.openweathermap.org/data/2.5/weather"
        async with httpx.AsyncClient(timeout=12) as client:
            response = await client.get(url, params={"lat": lat, "lon": lon, "appid": key, "units": "metric"})
            response.raise_for_status()
            payload = response.json()
        return {
            "location_name": payload.get("name") or "Current location",
            "temperature_c": float(payload["main"]["temp"]),
            "humidity": int(payload["main"]["humidity"]),
            "rainfall_mm": float(payload.get("rain", {}).get("1h", 0)),
            "wind_speed_mps": float(payload.get("wind", {}).get("speed", 0)),
        }

    def _irrigation(self, temp: float, rainfall: float, crop: str) -> str:
        if rainfall > 8:
            return "Skip irrigation today and check drainage channels."
        if temp > 34:
            return f"Give light irrigation to {crop} during cooler hours if soil moisture is low."
        return f"Maintain normal irrigation schedule for {crop}; verify soil moisture before watering."


weather_service = WeatherService()
