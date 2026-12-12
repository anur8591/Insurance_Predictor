
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from typing import Literal
import joblib
import pandas as pd
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI(title="Insurance Predictor API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load models and encoders
model = joblib.load("insurance_model.joblib")
encoders = joblib.load("label_encoders.joblib")

print("Model loaded successfully!")

print("\nFeature names:")
print(getattr(model, "feature_names_in_", None))

print("\nNumber of features:")
print(model.n_features_in_)

for col, encoder in encoders.items():
    print(f"\n{col}:")
    print(encoder.classes_)


# Input schema
class PredictionInput(BaseModel):
    age: int = Field(ge=18, le=64)
    sex: Literal["female", "male"]
    bmi: float = Field(ge=16.815, le=46.75)
    children: int = Field(ge=0, le=5)
    smoker: Literal["no", "yes"]
    Claim_Amount: float = Field(ge=3768.603, le=60712.92534)
    past_consultations: float = Field(ge=2, le=27)
    num_of_steps: float = Field(ge=769255, le=994419)
    Hospital_expenditure: float = Field(
        ge=57647.09,
        le=15841790
    )
    NUmber_of_past_hospitalizations: float = Field(
        ge=1,
        le=1
    )
    Anual_Salary: float = Field(
        ge=10036200,
        le=381289500
    )
    region: Literal[
        "northeast",
        "northwest",
        "southeast",
        "southwest"
    ]

# Home endpoint
@app.get("/")
def home():
    return {"message": "welcome to Insurance Predictor API"}


# Prediction endpoint
@app.post("/predict")
def predict(data: PredictionInput):

    input_data = pd.DataFrame([data.model_dump()])

    # Encode categorical features
    for col in ["sex", "smoker", "region"]:
        input_data[col] = encoders[col].transform(input_data[col])

    # Ensure correct feature order
    if hasattr(model, "feature_names_in_"):
        input_data = input_data.reindex(
            columns=model.feature_names_in_
        )

    print("\nInput DataFrame:")
    print(input_data)

    # Make prediction
    prediction = float(model.predict(input_data)[0])

    print("\nPrediction:", prediction)

    # Prevent negative predictions
    if prediction < 0:
        raise HTTPException(
            status_code=422,
            detail="Unable to generate a reliable prediction for these inputs."
        )

    return {
        "prediction": round(prediction, 2)
    }
