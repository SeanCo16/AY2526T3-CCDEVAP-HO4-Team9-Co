new Chart(
    document.getElementById("eventStatusChart"),
    {
        type: "bar",
        data: {
            labels: ["Approved", "Pending", "Rejected", "Completed"],
            datasets: [{
                data: [18, 8, 3, 25],
                backgroundColor: ["LightGreen", "Yellow", "LightCoral", "LightBlue"]
            }]
        },
        options: {
            responsive: true,
            indexAxis: 'y',
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    }
);


new Chart(
    document.getElementById("interestChart"),
    {
        type: "doughnut",
        data: {
            labels: ["Academic", "Sports", "Cultural", "Workshops", "Community"],
            datasets: [{
                data: [7, 3, 5, 4, 2],
                backgroundColor: ["Green", "Blue", "Orange", "Purple", "Red"]
            }]
        },
        options: {
            responsive: true,
        }
    }
);


new Chart(
    document.getElementById("upcomingChart"),
    {
        type: "bar",
        data: {
            labels: ["Aug", "Sep", "Oct", "Nov", "Dec"],
            datasets: [{
                label: "Upcoming Events",
                data: [4, 8, 6, 3, 5],
                backgroundColor: "DarkGreen"
            }]
        },
        options: {
            responsive: true,
        }
    }
);
