import sqlite3
from app.services.data_generator import generate_sleep_node
from app.services.data_processing import calculate_sleep_score
from datetime import datetime, timedelta

DATABASE_PATH = "database/sleep_data.db"

# DATABASE CONNECTION 
def get_db_connection():
    """Connect to SQLite database and set row_factory for dict-like access."""
    conn = sqlite3.connect(DATABASE_PATH)
    conn.row_factory = sqlite3.Row
    return conn


# INITIALIZES DATABASE
def init_db():
    """Create the sleep_data table if it doesn't exist."""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS sleep_data (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            sleep_duration REAL,
            restlessness INTEGER,
            avg_temp REAL,
            sleep_score INTEGER,
            recorded_at TEXT
        )
    """)
    conn.commit()
    conn.close()


# INSERT AND FETCH FUNCTIONS
def insert_sleep_capsule(data):
    """Insert a single sleep record into the database."""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO sleep_data (
            sleep_duration,
            restlessness,
            avg_temp,
            sleep_score,
            recorded_at
        ) VALUES (?, ?, ?, ?, ?)
    """, (
        data["sleep_duration"],
        data["restlessness"],
        data["avg_temp"],
        data["sleep_score"],
        data["recorded_at"]
    ))
    conn.commit()
    conn.close()

def fetch_all_sleep_capsules():
    """Fetch all sleep records as a list of dictionaries."""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM sleep_data")
    rows = cursor.fetchall()
    conn.close()
    return [dict(row) for row in rows]


# SEED DATABASE WITH RANDOM DATA
def seed_db(days=14):
    """
    Populate database with randomized sleep data if empty.
    
    - days: number of past days to generate
    """
    all_data = fetch_all_sleep_capsules()
    if all_data:
        return  # if DB already has data, do nothing

    today = datetime.now()
    for i in range(days):
        node_date = today - timedelta(days=i)
        sleep_data = generate_sleep_node(node_date)
        # Calculate sleep score for each generated node
        sleep_data["sleep_score"] = calculate_sleep_score(
            sleep_data["sleep_duration"],
            sleep_data["restlessness"],
            sleep_data["avg_temp"]
        )
        # Use the same date for recorded_at
        sleep_data["recorded_at"] = sleep_data["date"]
        insert_sleep_capsule(sleep_data)

