# Time Complexity Visualizer - Setup Instructions

Welcome to the Time Complexity Visualizer! This guide will take you from cloning the repository to running the application locally on your machine.

## Prerequisites
Before you begin, ensure you have the following installed:
- [Git](https://git-scm.com/downloads)
- [Python 3.x](https://www.python.org/downloads/) (includes `pip`)

---

## Step 1: Clone the Repository
Open your terminal (Command Prompt, PowerShell, or bash) and run the following command to clone the project to your local machine:
```bash
git clone <YOUR-GITHUB-REPO-URL>
cd TimeComplexityVisualizer
```
*(Replace `<YOUR-GITHUB-REPO-URL>` with the actual URL of your repository once uploaded).*

## Step 2: Set Up a Virtual Environment (Optional but Recommended)
It's best practice to use a virtual environment so the project dependencies don't interfere with your system-wide Python packages.
```bash
# On Windows
python -m venv venv
venv\Scripts\activate

# On macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

## Step 3: Install Dependencies
With your virtual environment activated, install Flask and any other required packages:
```bash
pip install -r requirements.txt
```

## Step 4: Run the Application
Start the Flask server by running the main Python file:
```bash
python app.py
```
You should see output similar to this:
```text
 * Serving Flask app 'app'
 * Debug mode: on
 * Running on http://127.0.0.1:5000
```

## Step 5: View the Application
Open your web browser (Chrome, Firefox, Safari, Edge) and navigate to:
**[http://127.0.0.1:5000](http://127.0.0.1:5000)**

Enjoy exploring the interactive Time Complexity Visualizer!

---
*To stop the server at any time, go back to your terminal and press `CTRL + C`.*
