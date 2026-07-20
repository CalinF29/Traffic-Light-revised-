const trafficLight = document.getElementById("trafficlight");

const colors = ["yellow", "green", "red"];
let currentState = 0;

function changeColor() {
    trafficLight.style.backgroundColor = colors[currentState];
    currentState = (currentState + 1) % colors.length;
}

trafficLight.addEventListener("click", changeColor);
setInterval(changeColor, 10000);