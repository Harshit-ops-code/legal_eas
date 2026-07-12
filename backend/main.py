from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from contextlib import asynccontextmanager
from pathlib import Path

from routes import auth, chat, contracts, documents, vault, benefits, lawyers, health


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    print("[STARTUP] Juris backend starting up...")
    yield
    # Shutdown
    print("[SHUTDOWN] Juris backend shutting down...")


app = FastAPI(
    title="Juris API",
    description="India's AI-powered legal platform backend",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "https://juris.app"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Ensure static directory exists
Path("static/generated").mkdir(parents=True, exist_ok=True)
app.mount("/static", StaticFiles(directory="static"), name="static")

# Register routers
app.include_router(auth.router, prefix="/api/v1/auth", tags=["Auth"])
app.include_router(chat.router, prefix="/api/v1/chat", tags=["Chat"])
app.include_router(contracts.router, prefix="/api/v1/contracts", tags=["Contracts"])
app.include_router(documents.router, prefix="/api/v1/documents", tags=["Documents"])
app.include_router(vault.router, prefix="/api/v1/vault", tags=["Vault"])
app.include_router(benefits.router, prefix="/api/v1/benefits", tags=["Benefits"])
app.include_router(lawyers.router, prefix="/api/v1/lawyers", tags=["Lawyers"])
app.include_router(health.router, prefix="/api/v1/health", tags=["Health"])


@app.get("/")
async def root():
    return {"message": "Juris API is running", "version": "1.0.0"}
