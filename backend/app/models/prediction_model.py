from sqlalchemy import Column, Integer, Float, DateTime
from datetime import datetime
from app.database.connection import Base

class Prediction(Base):
    __tablename__ = "predictions"

    id = Column(Integer, primary_key=True, index=True)
    area = Column(Float, nullable=False)
    bedrooms = Column(Integer, nullable=False)
    bathrooms = Column(Integer, nullable=False)
    floors = Column(Integer, nullable=False)
    age = Column(Integer, nullable=False)
    location_score = Column(Float, nullable=False)
    predicted_price = Column(Float, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)