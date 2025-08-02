document.getElementById("upload-csv").addEventListener("change", function (e) {
  const file = e.target.files[0];
  if (!file) return;

  Papa.parse(file, {
    header: true,
    skipEmptyLines: true,
    complete: function (results) {
      const data = results.data;
      renderTable(data);
      renderPieChart(data);
      renderBarChart(data);
      renderLineChart(data);
      updateSummaryStats(data); // 🔄 Call summary stats updater
      

    },
  });
});


// For Table

function renderTable(data) {
  const container = document.getElementById("table-container");
  container.innerHTML = "";

  if (!data.length) return;

  const table = document.createElement("table");
  const thead = document.createElement("thead");
  const tbody = document.createElement("tbody");

  const headers = Object.keys(data[0]);
  const headerRow = document.createElement("tr");
  headers.forEach((header) => {
    const th = document.createElement("th");
    th.textContent = header;
    headerRow.appendChild(th);
  });
  thead.appendChild(headerRow);

  data.forEach((row) => {
    const tr = document.createElement("tr");
    headers.forEach((header) => {
      const td = document.createElement("td");
      td.textContent = row[header];
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });

  table.appendChild(thead);
  table.appendChild(tbody);
  container.appendChild(table);
}

//For PieChart

function renderPieChart(data) {
  const ctx = document.getElementById("pieChart").getContext("2d");

  const cuisineCounts = {};
  data.forEach((row) => {
    const cuisine = row.cuisine_type;

    cuisineCounts[cuisine] = (cuisineCounts[cuisine] || 0) + 1;
  });

  const labels = Object.keys(cuisineCounts);
  const values = Object.values(cuisineCounts);

  if (window.pieChartInstance) window.pieChartInstance.destroy(); // destroy old chart if exists
  window.pieChartInstance = new Chart(ctx, {
    type: "pie",
    data: {
      labels: labels,
      datasets: [{
        data: values,
        backgroundColor: ["#7BB1FF", "#FFD700", "#FFA07A", "#90EE90", "#FFB6C1"],
      }],
    },
  });
}

//For BarChart
function renderBarChart(data) {
  const ctx = document.getElementById("barChart").getContext("2d");

  const cuisineRatings = {};
  const cuisineCounts = {};

  data.forEach((row) => {
    const cuisine = row.cuisine_type;
    const rating = parseFloat(row.rating);

    if (!isNaN(rating)) {
      cuisineRatings[cuisine] = (cuisineRatings[cuisine] || 0) + rating;
      cuisineCounts[cuisine] = (cuisineCounts[cuisine] || 0) + 1;
    }
  });

  const labels = Object.keys(cuisineRatings);
  const avgRatings = labels.map(cuisine =>
    (cuisineRatings[cuisine] / cuisineCounts[cuisine]).toFixed(2)
  );

  if (window.barChartInstance) window.barChartInstance.destroy();
  window.barChartInstance = new Chart(ctx, {
    type: "bar",
    data: {
      labels: labels,
      datasets: [{
        label: "Average Rating",
        data: avgRatings,
        backgroundColor: "#6C63FF",
      }],
    },
    options: {
      scales: {
        y: { beginAtZero: true, max: 5 },
      },
    },
  });
}

//For LineChart
function renderLineChart(data) {
  const ctx = document.getElementById("lineChart").getContext("2d");

  // Check if 'Date' column exists
  if (!data[0].Date) {
    document.getElementById("lineChart").parentElement.style.display = "none";
    return;
  } else {
    document.getElementById("lineChart").parentElement.style.display = "block";
  }

  const dateRatings = {};

  data.forEach((row) => {
    const date = row.date;
    const rating = parseFloat(row.rating);

    if (!isNaN(rating)) {
      if (!dateRatings[date]) dateRatings[date] = [];
      dateRatings[date].push(rating);
    }
  });

  const sortedDates = Object.keys(dateRatings).sort((a, b) => new Date(a) - new Date(b));
  const avgRatings = sortedDates.map(date => {
    const ratings = dateRatings[date];
    const avg = ratings.reduce((a, b) => a + b, 0) / ratings.length;
    return avg.toFixed(2);
  });

  if (window.lineChartInstance) window.lineChartInstance.destroy();
  window.lineChartInstance = new Chart(ctx, {
    type: "line",
    data: {
      labels: sortedDates,
      datasets: [{
        label: "Average Rating",
        data: avgRatings,
        borderColor: "#FF6384",
        backgroundColor: "#FF6384aa",
        fill: true,
        tension: 0.3,
      }],
    },
    options: {
      scales: {
        y: { beginAtZero: true, max: 5 },
      },
    },
  });
} 
 
/* Update Summary */ 

function updateSummaryPanel(data) {
  const totalPizzas = data.length;
  const citySet = new Set();
  const cuisineCounts = {};
  let totalPrice = 0;
  let priceCount = 0;

  data.forEach(row => {
    if (row.City) citySet.add(row.City);

    if (row.Cuisine) {
      cuisineCounts[row.Cuisine] = (cuisineCounts[row.Cuisine] || 0) + 1;
    }

    const price = parseFloat(row["Price (PKR)"]);
    if (!isNaN(price)) {
      totalPrice += price;
      priceCount++;
    }
  });

  const totalCities = citySet.size;

  let mostPopularCuisine = "-";
  let maxCount = 0;
  for (const [cuisine, count] of Object.entries(cuisineCounts)) {
    if (count > maxCount) {
      mostPopularCuisine = cuisine;
      maxCount = count;
    }
  }

  const avgPrice = priceCount > 0 ? (totalPrice / priceCount).toFixed(2) : "0.00";

  // Set values into the spans
  if (document.getElementById("total-outlets"))
    document.getElementById("total-outlets").textContent = totalPizzas;

  if (document.getElementById("total-cities"))
    document.getElementById("total-cities").textContent = totalCities;

  if (document.getElementById("popular-cuisine"))
    document.getElementById("popular-cuisine").textContent = mostPopularCuisine;

  if (document.getElementById("average-price"))
    document.getElementById("average-price").textContent = avgPrice;
}
