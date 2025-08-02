let pieChart, barChart, lineChart;

function renderPieChart(data) {
  const cuisineCounts = {};
  data.forEach((item) => {
    const cuisine = item.Cuisine || item.cuisine_type;
    cuisineCounts[cuisine] = (cuisineCounts[cuisine] || 0) + 1;
  });

  const labels = Object.keys(cuisineCounts);
  const values = Object.values(cuisineCounts);

  if (pieChart) pieChart.destroy();
  pieChart = new Chart(document.getElementById("pieChart"), {
    type: "pie",
    data: {
      labels: labels,
      datasets: [{
        data: values,
        backgroundColor: ["#f39c12", "#e74c3c", "#3498db", "#2ecc71", "#9b59b6"],
      }],
    },
  });
}

function renderBarChart(data) {
    const ctx = document.getElementById('barChart').getContext('2d');
    if (window.barChartInstance) {
        window.barChartInstance.destroy();
    }

    // Group by Cuisine and calculate average rating
    const cuisineRatings = {};
    data.forEach(row => {
        const cuisine = row['Cuisine'];
        const rating = parseFloat(row['Rating']);

        if (!isNaN(rating)) {
            if (!cuisineRatings[cuisine]) {
                cuisineRatings[cuisine] = { total: 0, count: 0 };
            }
            cuisineRatings[cuisine].total += rating;
            cuisineRatings[cuisine].count += 1;
        }
    });

    const cuisines = Object.keys(cuisineRatings);
    const avgRatings = cuisines.map(cuisine => {
        const group = cuisineRatings[cuisine];
        return group.total / group.count;
    });

    window.barChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: cuisines,
            datasets: [{
                label: 'Average Rating',
                data: avgRatings,
                backgroundColor: '#ffb347'
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 5,
                    title: {
                        display: true,
                        text: 'Average Rating'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Cuisine Types'
                    }
                }
            },
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const rating = context.raw.toFixed(1);
                            let emoji = '😐';
                            if (rating >= 4.5) emoji = '😍';
                            else if (rating >= 4.0) emoji = '😋';
                            else if (rating >= 3.0) emoji = '🙂';
                            else if (rating >= 2.0) emoji = '😕';
                            else emoji = '😖';
                            return `Avg Rating: ${rating} ${emoji}`;
                        }
                    }
                },
                legend: {
                    display: false
                }
            }
        }
    });
}


function renderLineChart(data) {
  const datePrices = {};

  data.forEach((item) => {
    const date = item.Date;
    const price = parseFloat(item["Price (PKR)"] || item.Price || 0);

    if (date && !isNaN(price)) {
      if (!datePrices[date]) datePrices[date] = [];
      datePrices[date].push(price);
    }
  });

  const sortedDates = Object.keys(datePrices).sort();
  const avgPrices = sortedDates.map(date => {
    const prices = datePrices[date];
    return prices.reduce((a, b) => a + b, 0) / prices.length;
  });

  if (lineChart) lineChart.destroy();
  lineChart = new Chart(document.getElementById("lineChart"), {
    type: "line",
    data: {
      labels: sortedDates,
      datasets: [{
        label: "Avg Price (PKR)",
        data: avgPrices,
        fill: false,
        borderColor: "#2ecc71",
        tension: 0.1
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: { beginAtZero: false },
      },
    }
  });
}