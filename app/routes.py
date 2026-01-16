from flask import Blueprint, jsonify, render_template
from app.services.data_generator import generate_sleep_node
from app.services.data_processing import calculate_sleep_score, calculate_7_day_trend
from app.models import insert_sleep_capsule, fetch_all_sleep_capsules

# Blueprint groups all routes
bp = Blueprint("routes", __name__)


# ROUTE 1 - Generate daily sleep data
@bp.route("/sleep/daily")
def daily_sleep():
    # Create one sleep data record
    sleep_data = generate_sleep_node()
    # Calculate sleep score
    sleep_data["sleep_score"] = calculate_sleep_score(
        sleep_data["sleep_duration"],
        sleep_data["restlessness"],
        sleep_data["avg_temp"]
    )
    sleep_data["recorded_at"] = sleep_data["date"]
    # Save to database
    insert_sleep_capsule(sleep_data)

    return jsonify(sleep_data)


# ROUTE 2 - Get all sleep records
@bp.route("/sleep/all")
def all_sleep():
    all_data = fetch_all_sleep_capsules()
    return jsonify(all_data)


# ROUTE 3 - 7-day trends
@bp.route("/sleep/trends")
def sleep_trends():
    all_data = fetch_all_sleep_capsules()
    trend = calculate_7_day_trend(all_data)
    return jsonify(trend)


# ROUTE 4 - Dashboard page
@bp.route("/dashboard")
def dashboard():
    return render_template("dashboard.html")




