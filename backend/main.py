from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.gemma import (
    translate_healthcare_text,
    analyze_healthcare_text
)

app = FastAPI(title="VaaniCare API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "VaaniCare API is running!",
        "status": "success"
    }


@app.get("/translate")
def translate(text: str):
    translation = translate_healthcare_text(text)

    return {
        "original_text": text,
        "translation": translation
    }


@app.get("/triage")
def triage(text: str):
    result = analyze_healthcare_text(text)

    return result