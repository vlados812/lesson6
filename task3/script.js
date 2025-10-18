const trafficLightEl = document.querySelector('#trafficLight');
const TrafficLightEl = document.querySelector('#TrafficLight');
const circle = document.querySelector('#circle');

trafficLightEl.addEventListener('click', makeGreen);
TrafficLightEl.addEventListener('click', makeYellow);
circle.addEventListener('click', makeRed);

function makeRed() {
circle.style.background = ('red');
    circle.removeEventListener('click', makeRed);
    circle.addEventListener('click', makeGreen);
    trafficLightEl.style.background = ('black');
    TrafficLightEl.style.background = ('black');
}

function makeYellow() {
    TrafficLightEl.style.background = ('yellow');
    TrafficLightEl.removeEventListener('click', makeYellow);
    TrafficLightEl.addEventListener('click', makeRed);
    circle.style.background = ('black');
    trafficLightEl.style.background = ('black');
}

function makeGreen() {
    trafficLightEl.style.background = ('green');
    trafficLightEl.removeEventListener('click', makeGreen);
    trafficLightEl.addEventListener('click', makeYellow);
     TrafficLightEl.style.background = ('black');
     circle.style.background = ('black');
}
