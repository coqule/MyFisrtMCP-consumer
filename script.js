const heightDisplay = document.getElementById('heightDisplay');
const heights = ['1.20 m', '1.20 metros', '120 cm'];
let index = 0;

function cycleHeight() {
  index = (index + 1) % heights.length;
  heightDisplay.textContent = heights[index];
}

setInterval(cycleHeight, 2600);
