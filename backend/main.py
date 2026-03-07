from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api import market_routes, worker_routes, chat_routes, prediction_routes
from services.scraper import scraper_service
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="The Skills Mirage API", description="Backend for The Skills Mirage workforce intelligence system")

@app.on_event("startup")
def startup_event():
    scraper_service.start_background_scraping()

# Configure CORS for frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, replace with frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(market_routes.router, prefix="/api/market", tags=["Market Data (Layer 1)"])
app.include_router(worker_routes.router, prefix="/api/worker", tags=["Worker Processing (Layer 2)"])
app.include_router(chat_routes.router, prefix="/api/chat", tags=["AI Chatbot"])
app.include_router(prediction_routes.router, prefix="/api/predictions", tags=["Prediction Engine"])

@app.get("/")
def read_root():
    return {"status": "online", "message": "Welcome to The Skills Mirage API"}
