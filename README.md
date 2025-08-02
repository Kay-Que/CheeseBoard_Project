# CheeseBoard Pizza Dashboard 🍕

A fully interactive and theme-switchable dashboard for visualizing pizza outlet data using CSV files. This project lets users upload pizza data and explore insights through a live summary panel, table, pie chart, bar chart, and line chart.

## 🔧 Features

-  **CSV Upload**: Upload your own CSV file to update all visualizations in real-time.
-  **Interactive Charts**: 
  - **Pie Chart** – shows the distribution of cuisines.
  - **Bar Chart** – displays outlet count by city.
  - **Line Chart** – plots average price trends over time.
-  **Table View**: View all data in a sortable table.
-  **Live Summary Panel**: Instantly updates with:
  - Total Pizzas (Outlets)
  - Number of Cities
  - Most Popular Cuisine
  - Average Price
- 🌗 **Dark/Light Theme**: Toggle between light and dark modes.

## 🗂️ Project Structure

```bash
CheeseBoard/
├── htm.html             # Main dashboard / landing page
├── table.html           # Table view of data
├── pie.html             # Pie chart visualization
├── bar.html             # Bar chart visualization
├── line.html            # Line chart visualization
├── parse.js             # JavaScript to handle CSV parsing and data distribution
├── chart.js             # Chart.js setup and rendering functions
├── styl.css             # Cool theme CSS with dark/light mode
├── summary.html         # Summary panel HTML fragment
├── PizzaData1.csv       # Sample CSV (no date)
├── PizzaData2.csv       # Sample CSV (with date and price)


📦 Libraries Used
PapaParse – CSV parsing in browser

Chart.js – Chart rendering

Vanilla JavaScript, HTML, CSS (no frameworks)

💡 Author
Created by Kashaf Qureshi for a data visualization project.