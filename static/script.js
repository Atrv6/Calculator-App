
const screen = document.getElementById("screen");
const buttons = document.querySelectorAll(".btn");
let operationString = "";
let lastEquals = false;
let operators = ["+","-","×","÷"];
buttons.forEach(button => {
    button.addEventListener("click", async () => {
        const value = button.textContent;
        if(lastEquals) {
            if(operators.includes(value)) {
                operationString = screen.value;
                screen.value = "Ans";
            } else {
                screen.value = "";
                operationString = "";
            }
            lastEquals = false;
        }
        if(value == "Clear") {
            operationString = "";
            screen.value = "";
        } else if(value == "×") {
            operationString += "*";
            screen.value += value;
        } else if(value == "÷") {
            operationString += "/";
            screen.value += value;
        } else if(value == "=") {
            try {
                screen.value = eval(operationString);
            } catch {
                screen.value = "Error";
            }
            lastEquals = true;
        } else {
            operationString += value;
            screen.value += value;
        }

    });
});