from pydantic import BaseModel, Field, ConfigDict
from datetime import datetime

class HouseInput(BaseModel):
    area: float = Field(..., gt=0, description="Area in square feet")
    bedrooms: int = Field(..., ge=1, description="Number of bedrooms")
    bathrooms: int = Field(..., ge=1, description="Number of bathrooms")
    floors: int = Field(..., ge=1, description="Number of floors")
    age: int = Field(..., ge=0, description="Age of the house in years")
    location_score: float = Field(..., ge=1, le=10, description="Location score from 1 to 10")


class PredictionResponse(BaseModel):
    id: int
    area: float
    bedrooms: int
    bathrooms: int
    floors: int
    age: int
    location_score: float
    predicted_price: float
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)


class PredictionInput(BaseModel):
    area: float = Field(..., gt=0)
    bedrooms: int = Field(..., gt=0)
    bathrooms: int = Field(..., gt=0)
    floors: int = Field(..., gt=0)
    age: int = Field(..., ge=0)
    location_score: float = Field(..., ge=1, le=10)