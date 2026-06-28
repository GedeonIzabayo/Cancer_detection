# Lung Cancer Survival Prediction using Random Forest

This project is a Machine Learning web application that predicts whether a lung cancer patient is likely to survive based on clinical and demographic information. The model is built using the Random Forest Classification algorithm, with a Flask backend and a React (Vite) frontend.

---

## Features

- Data preprocessing
- Random Forest Classification model
- Model evaluation
- REST API using Flask
- React frontend for prediction
- Trained model saved using Joblib

---

## Project Structure

```
Cancer Detection/
│
├── data/
│   └── lung_cancer.csv
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── models/
│   └── random_forest.pkl
│
├── src/
│   ├── preprocess.py
│   ├── train.py
│   ├── evaluate.py
│   └── predict.py
│
├── app.py
├── requirements.txt
└── README.md
```

---

## Dataset Features

The model uses the following input features:

| Feature | Description | Example |
|---------|-------------|---------|
| age | Patient age | 65 |
| gender | Gender (Encoded) | 0 = Female, 1 = Male |
| country | Country code (Encoded) | 2 |
| cancer_stage | Cancer stage (Encoded) | 0–3 |
| family_history | Family history of cancer | 0 = No, 1 = Yes |
| smoking_status | Smoking status (Encoded) | 0–3 |
| bmi | Body Mass Index | 26.4 |
| cholesterol_level | Cholesterol level | 210 |
| hypertension | Hypertension | 0 = No, 1 = Yes |
| asthma | Asthma | 0 = No, 1 = Yes |
| cirrhosis | Liver cirrhosis | 0 = No, 1 = Yes |
| other_cancer | Other cancer history | 0 = No, 1 = Yes |
| treatment_type | Treatment type (Encoded) | 0–3 |
| treatment_days | Days between diagnosis and treatment completion | 150 |

---

## Target Variable

| Target | Meaning |
|---------|---------|
| survived | 0 = No, 1 = Yes |

---

## Installation

Clone the repository.

```bash
git clone https://github.com/yourusername/lung-cancer-prediction.git
```

Install Python dependencies.

```bash
pip install -r requirements.txt
```

Install frontend dependencies.

```bash
cd frontend
npm install
```

---

## Training the Model

```bash
python -m src.train
```

The trained model is saved in:

```
models/random_forest.pkl
```

---

## Evaluating the Model

```bash
python -m src.evaluate
```

Evaluation metrics include:

- Accuracy
- Confusion Matrix
- Classification Report

---

## Running the Flask Backend

```bash
python app.py
```

The API will run at:

```
http://127.0.0.1:5000
```

---

## Running the React Frontend

```bash
cd frontend
npm run dev
```

Open your browser at:

```
http://localhost:5173
```

---

## API Endpoint

### POST `/predict`

Example request body:

```json
{
    "age": 65,
    "gender": 1,
    "country": 2,
    "cancer_stage": 3,
    "family_history": 1,
    "smoking_status": 2,
    "bmi": 28.4,
    "cholesterol_level": 210,
    "hypertension": 1,
    "asthma": 0,
    "cirrhosis": 0,
    "other_cancer": 0,
    "treatment_type": 1,
    "treatment_days": 150
}
```

Example response:

```json
{
    "prediction": 1
}
```

Where:

- **1** = Patient Survived
- **0** = Patient Did Not Survive

---

## Technologies Used

- Python
- Pandas
- NumPy
- Scikit-learn
- Flask
- Flask-CORS
- Joblib
- React
- Vite

---

## Machine Learning Algorithm

Random Forest Classifier

The Random Forest algorithm is an ensemble learning method that combines multiple decision trees to improve prediction accuracy and reduce overfitting.

---

## Future Improvements

- Use One-Hot Encoding instead of Label Encoding.
- Save the preprocessing pipeline with the trained model.
- Replace numeric inputs with dropdown menus in the frontend.
- Deploy the application using Render, Railway, or Heroku.
- Improve model performance through hyperparameter tuning.

---

## Author

Developed as a Machine Learning project for Lung Cancer Survival Prediction using Random Forest.