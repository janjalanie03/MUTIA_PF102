const mouseDisplay = document.getElementById('mouse-text');
const keyDisplay = document.getElementById('key-text');
const button = document.getElementById('my-button');
const buttonText = document.getElementById('button-text');

// Update coordinates when mouse moves
window.onmousemove = (event) => {
    mouseDisplay.innerText = `X: ${event.clientX}, Y: ${event.clientY}`;
};

// Update text when a key is pressed
window.onkeydown = (event) => {
    keyDisplay.innerText = `Pressed: ${event.key}`;
};

// Simple alert when button is clicked
button.onclick = () => {
    buttonText.innerText = 'You Clicked The Button!';
};