from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.prediction_routes import router as prediction_router
from app.database.connection import Base, engine
from app.models.prediction_model import Prediction

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="House Price Prediction API",
    description="A FastAPI backend for predicting house prices using a trained ML model",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/", tags=["Home"])
def home():
    return {"message": "House Price Prediction API is running"}

@app.get("/health")
def health_check():
    return {"status": "ok"}

app.include_router(prediction_router)