import joblib
import pandas as pd

model = joblib.load("models/random_forest.pkl")

def predict(data):

    df = pd.DataFrame([data])

    prediction = model.predict(df)

    return prediction[0]