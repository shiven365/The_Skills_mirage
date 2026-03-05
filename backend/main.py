from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api import market_routes, worker_routes, chat_routes

app = FastAPI(title="The Skills Mirage API", description="Backend for The Skills Mirage workforce intelligence system")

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

@app.get("/")
def read_root():
    return {"status": "online", "message": "Welcome to The Skills Mirage API"}
