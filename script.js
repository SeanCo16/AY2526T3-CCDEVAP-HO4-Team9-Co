new Chart(
    document.getElementById("eventStatusChart"),
    {
        type: "pie",
        data: {
            labels: ["Approved", "Pending", "Rejected", "Completed"],
            datasets: [{
                data: [25, 8, 3, 15],
                backgroundColor: ["LightGreen", "Yellow", "LightCoral", "LightBlue"]
            }]
        },
        options: {
            responsive: true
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