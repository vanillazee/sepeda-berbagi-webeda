import pandas as pd
import numpy as np

DATA = "data_bike_sharing.csv"

def load_data():
    df = pd.read_csv(DATA)
    df["dteday"] = pd.to_datetime(df["dteday"])
    df["day_of_week"] = df["dteday"].dt.dayofweek
    df["month"] = df["dteday"].dt.month

    return df


def get_summary(df: pd.DataFrame) -> dict:
    return {
        "n_rows": int(len(df)),
        "n_cols": int(df.shape[1]),
        "date_min": df["dteday"].min().strftime("%Y-%m-%d"),
        "date_max": df["dteday"].max().strftime("%Y-%m-%d"),
        "cnt_min": float(df["cnt"].min()),
        "cnt_max": float(df["cnt"].max()),
        "cnt_mean": float(df["cnt"].mean()),
        "cnt_median": float(df["cnt"].median())
    }


def get_cnt_distribution(df: pd.DataFrame) -> dict:
    counts, bin_edges = np.histogram(df["cnt"], bins=30)
    return {
        "bin_edges": bin_edges.tolist(),
        "counts": counts.tolist()
    }


def get_cnt_boxplot_stats(df: pd.DataFrame) -> dict:
    q1, q3 = df["cnt"].quantile([0.25, 0.75])
    iqr = q3 - q1
    lower = q1 - 1.5 * iqr
    upper = q3 + 1.5 * iqr
    outliers = int(((df["cnt"] < lower) | (df["cnt"] > upper)).sum())

    return {
        "q1": float(q1),
        "q3": float(q3),
        "iqr": float(iqr),
        "lower_fence": float(lower),
        "upper_fence": float(upper),
        "min": float(df["cnt"].min()),
        "max": float(df["cnt"].max()),
        "n_outliers": outliers
    }


def get_hourly_average(df: pd.DataFrame) -> list:
    hourly = df.groupby("hr")["cnt"].mean().reset_index()
    return hourly.to_dict(orient="records")


def get_temp_average(df: pd.DataFrame) -> list:
    temp_bin = pd.cut(df["temp"], bins=10)
    temp_avg = df.groupby(temp_bin)["cnt"].mean().reset_index()
    temp_avg["temp_bin"] = temp_avg["temp"].astype(str)
    temp_avg = temp_avg[["temp_bin", "cnt"]]
    return temp_avg.to_dict(orient="records")


def get_hum_average(df: pd.DataFrame) -> list:
    hum_bin = pd.cut(df["hum"], bins=10)
    hum_avg = df.groupby(hum_bin)["cnt"].mean().reset_index()
    hum_avg["hum_bin"] = hum_avg["hum"].astype(str)
    hum_avg = hum_avg[["hum_bin", "cnt"]]
    return hum_avg.to_dict(orient="records")


def get_monthly_average(df: pd.DataFrame) -> list:
    monthly = df.groupby("month")["cnt"].mean().reset_index()
    return monthly.to_dict(orient="records")


def get_weather_average(df: pd.DataFrame) -> list:
    weather = df.groupby("weathersit")["cnt"].mean().reset_index()
    return weather.to_dict(orient="records")


def get_correlation(df: pd.DataFrame) -> dict:
    num_cols = ["cnt", "temp", "atemp", "hum", "hr", "month"]
    corr = df[num_cols].corr()
    return corr.to_dict()