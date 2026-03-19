from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.schemas.house_schema import HouseInput, PredictionResponse
from app.database.connection import get_db
from app.services.prediction_service import (
    create_prediction_service,
    get_all_predictions_service,
    get_prediction_by_id_service,
    delete_all_predictions_service,
)

router = APIRouter(prefix="/predict", tags=["Prediction"])


@router.post("/")
def predict_price(data: HouseInput, db: Session = Depends(get_db)):
    input_data = data.model_dump()
    saved_prediction = create_prediction_service(db, input_data)

    return {
        "message": "Prediction successful and saved to database",
        "prediction_id": saved_prediction.id,
        "predicted_price": saved_prediction.predicted_price,
    }


@router.get("/history", response_model=list[PredictionResponse])
def get_prediction_history(db: Session = Depends(get_db)):
    return get_all_predictions_service(db)


@router.get("/history/{prediction_id}", response_model=PredictionResponse)
def get_prediction_by_id(prediction_id: int, db: Session = Depends(get_db)):
    prediction = get_prediction_by_id_service(db, prediction_id)
    if prediction is None:
        raise HTTPException(status_code=404, detail="Prediction not found")
    return prediction


@router.delete("/history")
def delete_prediction_history(db: Session = Depends(get_db)):
    return delete_all_predictions_service(db)