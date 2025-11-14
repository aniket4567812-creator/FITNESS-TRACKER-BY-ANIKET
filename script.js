let steps = 0;
let calories = 0;
let speedData = [];
let timeData = [];
let startTime = null;

const stepsEl = document.getElementById("steps");
const speedEl = document.getElementById("speed");
const caloriesEl = document.getElementById("calories");
const timeEl = document.getElementById("time");
const startBtn = document.getElementById("startBtn");

// GRAPH SETUP
const ctx = document.getElementById("graph").getContext("2d");
let chart = new Chart(ctx, {
    type: "line",
    data: {
        labels: [],
        datasets: [{
            label: "Steps Over Time",
            data: [],
            borderWidth: 3
        }]
    }
});

function updateGraph() {
    chart.data.labels.push(timeData.length);
    chart.data.datasets[0].data.push(steps);
    chart.update();
}

// MOTION STEP DETECTION
window.addEventListener("devicemotion", (event) => {
    let acc = event.accelerationIncludingGravity;
    let magnitude = Math.sqrt(acc.x**2 + acc.y**2 + acc.z**2);

    if (magnitude > 15) {
        steps++;
        stepsEl.textContent = steps;
        calories = steps * 0.04;  
        caloriesEl.textContent = calories.toFixed(2);

        updateGraph();
    }
});

// GPS SPEED
navigator.geolocation.watchPosition((pos) => {
    let sp = pos.coords.speed * 3.6;
    speedEl.textContent = sp ? sp.toFixed(1) : "0";
}, () => {}, { enableHighAccuracy: true });

// TIMER
setInterval(() => {
    if (!startTime) return;

    let sec = Math.floor((Date.now() - startTime) / 1000);
    timeEl.textContent = sec;

    timeData.push(sec);
}, 1000);

// START BUTTON
startBtn.addEventListener("click", () => {
    document.getElementById("loader").style.display = "flex";
    setTimeout(() => {
        document.getElementById("loader").style.display = "none";
        startTime = Date.now();
    }, 2000);
});
