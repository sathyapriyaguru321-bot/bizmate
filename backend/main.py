from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from config import CORS_ORIGINS
from routers import auth, finance, trust_score

app = FastAPI(
    title="BizMate API",
    description="Backend API for BizMate — income, expense, and trust score management for small businesses.",
    version="1.0.0",
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(auth.router)
app.include_router(finance.router)
app.include_router(trust_score.router)


@app.get("/")
async def root():
    return {
        "app": "BizMate API",
        "version": "1.0.0",
        "docs": "/docs",
    }


@app.get("/health")
async def health():
    return {"status": "ok"}
