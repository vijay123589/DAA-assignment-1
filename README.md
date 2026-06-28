# Time Complexity Visualizer

An interactive web application built with Flask and Chart.js to visualize the growth of common Big-O time complexities.

## Features
- **Interactive Graph**: Observe how different time complexities (O(1), O(log n), O(n), O(n log n), O(n²)) grow as the input size `n` increases.
- **Dynamic Slider**: Adjust the input size `n` dynamically (1 to 100) and instantly see the updated chart.
- **Complexity Cards**: Information cards providing formulas and real-world examples for each time complexity.
- **Comparison Table**: A tabular view comparing different complexities across varying input sizes.
- **Dark Mode**: Built-in toggle for light and dark themes.
- **Responsive Design**: The application works seamlessly on desktop and mobile devices.

## Technology Stack
- **Backend**: Flask (Python)
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Graphing Library**: Chart.js

## Folder Structure
```
TimeComplexityVisualizer/
│── app.py                 # Flask application entry point
│── requirements.txt       # Python dependencies
│── README.md              # Project documentation
│
├── templates/
│   └── index.html         # Main HTML template
│
├── static/
│   ├── style.css          # Styling for the application
│   └── script.js          # JavaScript logic for chart and interactions
```

## Installation and Running Locally

1. **Clone or Download the Repository**
2. **Navigate to the Project Directory**
   ```bash
   cd TimeComplexityVisualizer
   ```
3. **Install Dependencies**
   ```bash
   pip install -r requirements.txt
   ```
4. **Run the Application**
   ```bash
   python app.py
   ```
5. **View in Browser**
   Open your browser and navigate to `http://127.0.0.1:5000/`.

## Screenshots
*(Add screenshots here)*
