# app.py
from flask import Flask, jsonify
from flask_cors import CORS
import eda_service as eda

app = Flask(__name__)
CORS(app)

df = eda.load_data()

@app.route("/api/summary")
def summary():
    return jsonify(eda.get_summary(df))


@app.route("/api/cnt/distribution")
def cnt_distribution():
    return jsonify(eda.get_cnt_distribution(df))


@app.route("/api/cnt/boxplot")
def cnt_boxplot():
    return jsonify(eda.get_cnt_boxplot_stats(df))


@app.route("/api/hourly")
def hourly():
    return jsonify(eda.get_hourly_average(df))


@app.route("/api/temp")
def temp_avg():
    return jsonify(eda.get_temp_average(df))


@app.route("/api/hum")
def hum_avg():
    return jsonify(eda.get_hum_average(df))


@app.route("/api/monthly")
def monthly():
    return jsonify(eda.get_monthly_average(df))


@app.route("/api/weather")
def weather():
    return jsonify(eda.get_weather_average(df))


@app.route("/api/correlation")
def correlation():
    return jsonify(eda.get_correlation(df))


if __name__ == "__main__":
    app.run(debug=False)