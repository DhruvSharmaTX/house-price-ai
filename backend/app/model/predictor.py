import os
import joblib
import pandas as pd

model_path = os.path.join("saved_models", "house_price_model.pkl")
model = joblib.load(model_path)

def predict_house_price(house_data: dict):
    input_df = pd.DataFrame([house_data])
    prediction = model.predict(input_df)
    return float(prediction[0])