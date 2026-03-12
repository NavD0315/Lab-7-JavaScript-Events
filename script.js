const hoverButton = document.getElementById("hoverButton");
const mouseMessage = document.getElementById("mouseMessage");

hoverButton.addEventListener("mouseover", function () {
    mouseMessage.textContent = "Mouse is hovering over the button.";
});

hoverButton.addEventListener("mouseout", function () {
    mouseMessage.textContent = "Mouse left the button.";
});


const keyboardInput = document.getElementById("keyboardInput");
const keyMessage = document.getElementById("keyMessage");

keyboardInput.addEventListener("keyup", function (event) {
    keyMessage.textContent = "Last key pressed: " + event.key;
});