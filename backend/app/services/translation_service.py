TELUGU_MAP = {
    "Low": "తక్కువ",
    "Medium": "మధ్యస్థం",
    "High": "ఎక్కువ",
    "Consult a local agriculture expert before applying chemical treatment.": "రసాయన చికిత్సకు ముందు స్థానిక వ్యవసాయ నిపుణుడిని సంప్రదించండి.",
}


def localize_text(text: str, language: str) -> str:
    if language != "te":
        return text
    return TELUGU_MAP.get(text, text)


def localize_list(values: list[str], language: str) -> list[str]:
    if language != "te":
        return values
    return [TELUGU_MAP.get(value, value) for value in values]
