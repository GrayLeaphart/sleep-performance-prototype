import random
from datetime import datetime, timedelta

# Generate one night of sleep data
def generate_sleep_node(date=None):
    if date is None:
        date = datetime.now()

    return {
        "date": date.strftime("%Y-%m-%d"),       # date of sleep
        "sleep_duration": round(random.uniform(4.5, 9.5), 2),  # hours slept
        "restlessness": random.randint(5, 45),   # movement events
        "avg_temp": round(random.uniform(35.5, 37.8), 1)  # body temp
    }

# Generate 7 nights of sleep data
def generate_week_nodes():
    today = datetime.now()
    return [
        generate_sleep_node(today - timedelta(days=i))
        for i in range(7)
    ]
