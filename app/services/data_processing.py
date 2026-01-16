# Calculates a sleep score (0–100) based on sleep metrics
def calculate_sleep_score(sleep_duration, restlessness, avg_temp):
    score = 100
     # Ideal Sleep duration
    if sleep_duration < 7:
        score -= (7 - sleep_duration) * 10
    elif sleep_duration > 9:
        score -= (sleep_duration - 9) * 5
    # Penalize restlessness
    score -= restlessness * 2
    # Penalize temperature deviation (ideal ~ 36.6°C)
    score -= abs(avg_temp - 36.6) * 2
    # Keep score in 0–100
    score = max(0, min(100, int(score)))
    return score

# Calculate 7-day average trend
def calculate_7_day_trend(sleep_records):
    last_7 = sleep_records[-7:]

    if not last_7:
        return {}

    avg_duration = sum(r["sleep_duration"] for r in last_7) / len(last_7)
    avg_score = sum(r["sleep_score"] for r in last_7) / len(last_7)

    return {
        "avg_sleep_duration": round(avg_duration, 2),
        "avg_sleep_score": round(avg_score, 1),
        "nights_analyzed": len(last_7)
    }
