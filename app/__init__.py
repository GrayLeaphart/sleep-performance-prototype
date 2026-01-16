from flask import Flask
from app.models import init_db, seed_db

# APPLICATION FACTORY
def create_app():
    """
    Flask application factory.
    
    - Initializes database
    - Seeds database with random data (if empty)
    - Registers routes
    """
    app = Flask(__name__)

    # INITIALIZES DATABASE
    init_db()

   
    # SEED RANDOM DATA FOR DASHBOARD
    seed_db()  # Populates 14 days of random sleep data if DB is empty


    # REGISTER ROUTES
    from app.routes import bp
    app.register_blueprint(bp)

    return app
