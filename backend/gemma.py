import os
import json
from dotenv import load_dotenv
from google import genai

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    raise ValueError("GEMINI_API_KEY is missing from .env")

client = genai.Client(api_key=api_key)

print("Gemma 4 API key loaded:", bool(api_key))


def translate_healthcare_text(text):
    prompt = f"""
Translate the following Kannada healthcare message into clear English.

Do not diagnose.
Return only the English translation.

Kannada message:
{text}
"""

    response = client.models.generate_content(
        model="models/gemma-4-26b-a4b-it",
        contents=prompt
    )

    return response.text.strip()


def analyze_healthcare_text(text):
    prompt = f"""
You are VaaniCare, a multilingual healthcare triage assistant.

The user may describe a health concern in Kannada.

Analyze the message and return ONLY valid JSON.

Do NOT diagnose the patient.
This is preliminary triage only.

Return exactly this structure:

{{
    "original_text": "{text}",
    "language": "Kannada",
    "intent": "healthcare_symptom",
    "symptoms": [],
    "urgency": "LOW",
    "recommendation": "",
    "emergency": false,
    "safety_note": "This is preliminary triage information and not a medical diagnosis."
}}

Urgency must be exactly one of:
LOW
MEDIUM
HIGH
EMERGENCY

If symptoms suggest a potentially life-threatening emergency:
- Set emergency to true
- Set urgency to EMERGENCY
- Recommend immediate professional emergency care

User message:
{text}
"""

    response = client.models.generate_content(
        model="models/gemma-4-26b-a4b-it",
        contents=prompt
    )

    result = response.text.strip()

    if result.startswith("```"):
        result = result.replace("```json", "")
        result = result.replace("```", "")
        result = result.strip()

    return json.loads(result)