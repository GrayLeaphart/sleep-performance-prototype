# Sleep Performance Prototype

This is a Flask-based dashboard application that tracks and visualizes sleep performance metrics.  
This prototype automatically generates randomized sleep data for demonstration, so the dashboard is immediately functional without any manual data entry for ease of use when showing to potential employers

# Features

- Interactive Dashboard: Weekly summaries, daily metrics, recovery badges, and 7-day trends.

- Charts and Visualizations: Built with Chart.js for dynamic, interactive sleep metrics.

- Automated Random Data: 14 days of randomized sleep data seeded automatically on first run.

- Export Options: Download CSV or PDF reports directly from the dashboard.

- Employer-Friendly Demo: Ready-to-go dashboard, no manual data entry needed.

- Responsive Design: Modern CSS styling with animated gifs and visualizes

# Project Structure

sleep-performance-prototype/
│
├── app/
│ ├── init.py 
│ ├── routes.py 
│ ├── models.py 
│ ├── services/ 
│ │ ├── init.py
│ │ ├── data_generator.py
│ │ └── data_processing.py
│ ├── static/
│ │ ├── css/
│ │ │ └── styles.css
│ │ ├── js/
│ │ │ └── dashboard.js
│ │ └── img/
│ │ └── sleep_animation.gif
│ └── templates/
│ └── dashboard.html
├── database/
│ └── sleep_data.db
├── README.md
├── requirements.txt
└── run.py

# Technology Stack

- **Backend**: Python 3.10+, Flask  
- **Database**: SQLite  
- **Frontend**: HTML, CSS, JavaScript  
- **Charts & Visualization**: Chart.js (via CDN)  
- **PDF Export**: html2canvas + jsPDF (via CDN)  
- **Version Control**: Git / GitHub  

This stack ensures a lightweight, fully functional dashboard that runs locally without external dependencies beyond a modern web browser.

# How to Run Instructions

Follow these steps to run the app locally:

Sleep Performance Prototype - Run Instructions -

Follow these steps to run the Sleep Performance Prototype locally:

# 1. Clone the repository
   Open your terminal or command prompt and run:

       git clone https://github.com/GrayLeaphart/sleep-performance-prototype.git
       cd sleep-performance-prototype

# 2. Create a Python virtual environment

       python -m venv venv

# 3. Activate the virtual environment

   - On macOS / Linux:

         source venv/bin/activate

   - On Windows (PowerShell):

         venv\Scripts\Activate.ps1

# 4. Install dependencies

       pip install -r requirements.txt

# 5. Run the application

       python run.py

   - The app will automatically open the dashboard in your default browser at:
         http://127.0.0.1:5000/dashboard
   - The database will be seeded with 14 days of random sleep data for demo purposes.

# 6. Explore the dashboard

   - View weekly summaries, daily metrics, recovery badges, and 7-day trends.
   - Use the "Export CSV" or "Export PDF" buttons to download data.
   - Dashboard is fully interactive and demo-ready.

# 7. Stopping the app

   - Press `Ctrl + C` in the terminal to stop the Flask server.
   - Deactivate the virtual environment with:

         deactivate   (macOS/Linux)
         venv\Scripts\Deactivate.ps1  (Windows)

# Notes

- No manual data entry is required, all charts and metrics are pre-populated
- Ensure you have Python 3.10+ installed on your system
- Chart.js, html2canvas, and jsPDF are loaded via CDN, no additional installation is required for them


