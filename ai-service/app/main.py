from datetime import datetime, timezone
import os

from fastapi import FastAPI

app = FastAPI(
    title="CivicAssist AI Service",
    description="Phase 1 FastAPI service scaffold for CivicAssist AI.",
    version="0.1.0",
)


@app.get("/")
def read_root() -> dict[str, str]:
    """Basic root route identifying the AI service."""
    return {
        "service": "civicassist-ai-service",
        "message": "CivicAssist AI FastAPI service is running.",
        "healthCheck": "/health",
    }


@app.get("/health")
def health_check() -> dict[str, str]:
    """Phase 1 health-check endpoint."""
    return {
        "status": "ok",
        "service": "civicassist-ai-service",
        "version": app.version,
        "environment": os.getenv("ENVIRONMENT", "development"),
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }
