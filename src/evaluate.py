import joblib

from sklearn.metrics import accuracy_score
from sklearn.metrics import classification_report
from sklearn.metrics import confusion_matrix

from sklearn.model_selection import train_test_split

from src.preprocess import load_and_preprocess

df = load_and_preprocess("data/lung_cancer.csv")

X = df.drop("survived", axis=1)
y = df["survived"]

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

model = joblib.load("models/random_forest.pkl")

pred = model.predict(X_test)

print("Accuracy")

print(accuracy_score(y_test, pred))

print()

print(classification_report(y_test, pred))

print()

print(confusion_matrix(y_test, pred))