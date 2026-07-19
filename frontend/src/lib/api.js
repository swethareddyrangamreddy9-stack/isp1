const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api";

export async function detectDisease({ file, crop, userId, language }) {
  const body = new FormData();
  body.append("file", file);
  body.append("crop", crop || "auto");
  body.append("language", language);
  if (userId) body.append("user_id", userId);
  const response = await fetch(`${API_BASE}/detect-disease`, { method: "POST", body });
  if (!response.ok) throw new Error("Disease detection failed");
  return response.json();
}

export async function getWeatherAdvisory(payload) {
  const response = await fetch(`${API_BASE}/weather-advisory`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  if (!response.ok) throw new Error("Weather advisory failed");
  return response.json();
}

export async function askAssistant(payload) {
  const response = await fetch(`${API_BASE}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  if (!response.ok) throw new Error("AI assistant failed");
  return response.json();
}

export async function getHistory(userId) {
  const url = userId ? `${API_BASE}/history?user_id=${encodeURIComponent(userId)}` : `${API_BASE}/history`;
  const response = await fetch(url);
  if (!response.ok) return [];
  return response.json();
}

export async function identifyPest({ file, crop, userId, language }) {
  const body = new FormData();
  body.append("file", file);
  body.append("crop", crop || "general");
  body.append("language", language);
  if (userId) body.append("user_id", userId);
  const response = await fetch(`${API_BASE}/identify-pest`, { method: "POST", body });
  if (!response.ok) throw new Error("Pest identification failed");
  return response.json();
}
