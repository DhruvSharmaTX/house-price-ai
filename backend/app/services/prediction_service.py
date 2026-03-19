from sqlalchemy.orm import Session
from app.models.prediction_model import Prediction
from app.model.predictor import predict_house_price


def create_prediction_service(db: Session, input_data: dict):
    predicted_price = predict_house_price(input_data)

    new_prediction = Prediction(
        area=input_data["area"],
        bedrooms=input_data["bedrooms"],
        bathrooms=input_data["bathrooms"],
        floors=input_data["floors"],
        age=input_data["age"],
        location_score=input_data["location_score"],
        predicted_price=predicted_price,
    )

    db.add(new_prediction)
    db.commit()
    db.refresh(new_prediction)

    return new_prediction


def get_all_predictions_service(db: Session):
    return db.query(Prediction).order_by(Prediction.id.desc()).all()


def get_prediction_by_id_service(db: Session, prediction_id: int):
    return db.query(Prediction).filter(Prediction.id == prediction_id).first()


def delete_all_predictions_service(db: Session):
    deleted_count = db.query(Prediction).delete()
    db.commit()

    return {
        "message": "All prediction history deleted successfully",
        "deleted_count": deleted_count,
    }