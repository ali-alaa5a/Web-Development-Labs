 
const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let current = "0";
let previous = null;
let operator = null;
let reset = false;

function calculate(a, b, op) {
    switch (op) {
        case "+": return a + b;
        case "-": return a - b;
        case "*": return a * b;
        case "/": return b === 0 ? "Error" : a / b;
    }
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;

        if (value === "C") {
            current = "0";
            previous = null;
            operator = null;
            reset = false;
        } else if (value === "DEL") {
            current = current.slice(0, -1) || "0";
        } else if (["+", "-", "*", "/"].includes(value)) {
            if (previous !== null && !reset) {
                current = String(calculate(previous, Number(current), operator));
            }
            previous = Number(current);
            operator = value;
            reset = true;
        } else if (value === "=") {
            if (previous !== null && operator !== null) {
                current = String(calculate(previous, Number(current), operator));
                previous = null;
                operator = null;
                reset = true;
            }
        } else {
            if (reset || current === "Error") {
                current = "0";
                reset = false;
            }

            if (value === ".") {
                if (!current.includes(".")) current += ".";
            } else {
                current = current === "0" ? value : current + value;
            }
        }

        display.value = current;
    });
});
