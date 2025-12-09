
const previousOperationText = document.getElementById("previous-operation");
const currentOperationText = document.getElementById("current-operation");

const numberButtons = document.querySelectorAll("[data-number]");
const operatorButtons = document.querySelectorAll("[data-operator]");
const clearButton = document.querySelector("[data-action='clear']");
const clearEntryButton = document.querySelector("[data-action='clear-entry']");
const deleteButton = document.querySelector("[data-action='delete']");
const equalsButton = document.querySelector("[data-action='equals']");


const historyList = document.getElementById("history-list");


let currentValue = "0";   
let previousValue = "";   
let currentOperator = null; 
let history = [];        


function updateDisplay() {
    currentOperationText.textContent = currentValue;
    if (currentOperator && previousValue !== "") {
        previousOperationText.textContent = `${previousValue} ${currentOperator}`;
    } else {
        previousOperationText.textContent = "";
    }
}


function appendNumber(number) {

    if (number === "." && currentValue.includes(".")) return;

   
    if (currentValue === "0" && number !== ".") {
        currentValue = number;
    } else {
        currentValue += number;
    }

    updateDisplay();
}


function chooseOperator(operator) {
 
    if (currentValue === "") return;

   
    if (currentOperator && previousValue !== "") {
        calculate();
    }

    previousValue = currentValue;
    currentValue = "0";
    currentOperator = operator;
    updateDisplay();
}


function clearAll() {
    currentValue = "0";
    previousValue = "";
    currentOperator = null;
    updateDisplay();
}


function clearEntry() {
    currentValue = "0";
    updateDisplay();
}


function deleteLast() {
    if (currentValue.length <= 1) {
        currentValue = "0";
    } else {
        currentValue = currentValue.slice(0, -1);
    }
    updateDisplay();
}

function calculate() {
    if (currentOperator === null || previousValue === "" || currentValue === "") {
        return;
    }

    const prev = parseFloat(previousValue);
    const curr = parseFloat(currentValue);
    let result;

    if (isNaN(prev) || isNaN(curr)) {
        return;
    }

    switch (currentOperator) {
        case "+":
            result = prev + curr;
            break;
        case "-":
            result = prev - curr;
            break;
        case "*":
            result = prev * curr;
            break;
        case "/":
          
            if (curr === 0) {
                currentValue = "Erro (divisão por 0)";
                previousValue = "";
                currentOperator = null;
                updateDisplay();
                return;
            }
            result = prev / curr;
            break;
        default:
            return;
    }

   
    const expression = `${prev} ${currentOperator} ${curr} = ${result}`;


    addToHistory(expression, result);


    currentValue = result.toString();
    previousValue = "";
    currentOperator = null;
    updateDisplay();
}

function addToHistory(expression, result) {
    history.unshift({ expression, result }); 


    historyList.innerHTML = "";

    history.forEach((item, index) => {
        const li = document.createElement("li");
        li.textContent = item.expression;
        li.dataset.index = index;
        historyList.appendChild(li);
    });
}


historyList.addEventListener("click", function (event) {
    const clickedItem = event.target;
    if (clickedItem.tagName.toLowerCase() === "li") {
        const index = clickedItem.dataset.index;
        const item = history[index];
        if (!item) return;

     
        currentValue = item.result.toString();
        previousValue = "";
        currentOperator = null;
        updateDisplay();
    }
});


numberButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const number = button.dataset.number;
        appendNumber(number);
    });
});


operatorButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const operator = button.dataset.operator;
        chooseOperator(operator);
    });
});


clearButton.addEventListener("click", clearAll);
clearEntryButton.addEventListener("click", clearEntry);
deleteButton.addEventListener("click", deleteLast);
equalsButton.addEventListener("click", calculate);


updateDisplay();
