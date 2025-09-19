function appendValue(value) {
    const display = document.getElementById("display");
    const lastChar = display.value.slice(-1);
    // Prevent two operators in a row
    if ("+-/.".includes(value) && "+-/.".includes(lastChar)) return;
    display.value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function calculateResult() {
    const display = document.getElementById("display");
    try {
        let result = eval(display.value);
        // Round to 6 decimal places
        display.value = Math.round(result * 1000000)/1000000;
    } catch {
        display.value = "Error";
    }
}