from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os

from backend.routes.score import router as score_router
from backend.routes.tailor import router as tailor_router
from backend.routes.upload import router as upload_router

app = FastAPI(title="AutoAlign API", description="Dynamic Resume Tailoring Engine")

# ── CORS Middleware ──
# Read allowed origins from environment variable or default to localhost
allowed_origins_str = os.getenv("ALLOWED_ORIGINS", "http://localhost:5173,http://localhost:3000")
allowed_origins = [origin.strip() for origin in allowed_origins_str.split(",") if origin.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=[
        "X-Before-Score", "X-After-Score", "X-Improvement",
        "X-Before-ATS", "X-After-ATS",
        "X-Before-LLM", "X-After-LLM",
        "X-Matched-Keywords", "X-Missing-Keywords",
        "Content-Disposition",
    ],
)

@app.get("/")
def root():
    return {"message": "AutoAlign API running"}

app.include_router(upload_router, prefix="/api")
app.include_router(score_router, prefix="/api")
app.include_router(tailor_router, prefix="/api")