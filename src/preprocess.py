import pandas as pd
from sklearn.preprocessing import LabelEncoder


def load_and_preprocess(filepath):

    df = pd.read_csv(filepath)

    # Remove ID
    df = df.drop("id", axis=1)

    # Convert dates to datetime
    df["diagnosis_date"] = pd.to_datetime(df["diagnosis_date"])
    df["end_treatment_date"] = pd.to_datetime(df["end_treatment_date"])

    # Treatment duration
    df["treatment_days"] = (
        df["end_treatment_date"] -
        df["diagnosis_date"]
    ).dt.days

    # Remove original dates
    df.drop(
        ["diagnosis_date", "end_treatment_date"],
        axis=1,
        inplace=True
    )

    encoder = LabelEncoder()

    categorical = df.select_dtypes(include="object").columns

    for col in categorical:
        df[col] = encoder.fit_transform(df[col])

    return df