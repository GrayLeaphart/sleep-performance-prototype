from app import create_app
import webbrowser
import threading
import os


# flask app creation
app = create_app()


# This automatically opens the dashboard in browser
def open_browser():
    """Open the default web browser to the dashboard page."""
    webbrowser.open("http://127.0.0.1:5000/dashboard")  # makes sure of single single tab

# Only opens browser if not in Flask reloader process
if os.environ.get("WERKZEUG_RUN_MAIN") == "true":
    threading.Timer(1.5, open_browser).start()

# runs the flask app
if __name__ == "__main__":
    # the debug=True allows for auto-reload for development
    app.run(debug=True)

