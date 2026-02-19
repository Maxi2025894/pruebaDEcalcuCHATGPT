const display = document.getElementById("display");
const memeText = document.getElementById("memeText");

function appendValue(value) {
    display.value += value;
    memeText.innerText = "Minando números... ⛏️";
}

function clearDisplay() {
    display.value = "";
    memeText.innerText = "Inventario limpio 🧹";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
    memeText.innerText = "Borrando como aldeano confundido 🤨";
}

function calculate() {
    try {
        display.value = eval(display.value);
        memeText.innerText = "¡Creeper explotó el resultado! 💥";
    } catch {
        memeText.innerText = "Error 404 en la mina 😵";
    }
}
