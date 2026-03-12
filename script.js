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

const form = document.getElementById("myForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", function(event) {
    event.preventDefault();
    formMessage.textContent = "Form submitted successfully!";
});


const focusInput = document.getElementById("focusInput");
const focusMessage = document.getElementById("focusMessage");

focusInput.addEventListener("focus", function() {
    focusMessage.textContent = "Input field is focused.";
});

focusInput.addEventListener("blur", function() {
    focusMessage.textContent = "Input field lost focus.";
});


const buttonContainer = document.getElementById("buttonContainer");
const delegationMessage = document.getElementById("delegationMessage");

buttonContainer.addEventListener("click", function(event) {
    if(event.target.tagName === "BUTTON") {
        delegationMessage.textContent = "You clicked " + event.target.textContent;
    }
});