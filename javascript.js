// Global data variables
let num1;
let num2;
let operator;
let displayText;
let startNewCalc = false;

const display = document.getElementById('display');


// Entry / Update
function updateDisplay() {
    function checkDefined(val) {
        if (typeof(val) == 'undefined' || val == null || val == '=') return '';
        return val;
    }

    if (num1 || num1 == 0) displayText = `${num1} ${checkDefined(operator)} ${checkDefined(num2)}`.trimEnd();
    if (num1 == '') displayText = '0';

    display.textContent = displayText;
}

function enterNum(val) {
    if (startNewCalc) clearAll();

    if (operator) {
        if (val == '.' && num2.includes('.')) return;
        if (num2) num2 = `${num2}${val}`;
        if (!num2) num2 = val;
    }

    else if (num1) {
        if (val == '.' && num1.includes('.')) return;
        num1 = `${num1}${val}`;
    }

    else if (!num1) num1 = val;

    updateDisplay();
}

function enterOperator(newOperator) {
    if (startNewCalc) startNewCalc = false;
    if (newOperator == '=' && num2) startNewCalc = true;
    
    if (num2) {
        num1 = operate(operator, Number(num1), Number(num2));
        num2 = null;
    }
    
    if (!num1) num1 = 0;
    
    operator = newOperator;
    if(newOperator == '=') operator = null;
    
    updateDisplay();
}

function deleteLast() {
    if (num2) num2 = String(num2).slice(0, -1);
    else if (operator) operator = null; 
    else if (!operator) num1 = String(num1.slice(0, -1));

    updateDisplay();
}

function clearAll() {
    num1 = null;
    num2 = null;
    operator = null;
    displayText = '0'
    startNewCalc = false;

    updateDisplay();
}


// Calculations
const round = num => (Math.round(num * 10000)/10000)
const add = (a, b) => round(a + b);
const subtract = (a, b) => round(a - b);
const multiply = (a, b) => round(a * b);

const divide = (a, b) => {
    if (b == 0 || b == '0') {
        clearAll();
        return 'Cannot divide by 0';
    }

    return round(a / b);
}

function operate(operation, a, b) {
    switch (operation) {
        case '+': return add(a, b);
        case '-': return subtract(a, b);
        case 'x':
        case '*': return multiply(a, b);
        case '÷':
        case '/': return divide(a, b);
        case '=': return operate(operator, a, b);
    }
}


// Event Listeners
const numberButtons = [...document.getElementsByClassName('number')]
numberButtons.forEach(num => num.addEventListener("click", () => enterNum(num.textContent)));

const operatorButtons = [...document.getElementsByClassName('operator')]
operatorButtons.forEach(operator => operator.addEventListener("click", () => enterOperator(operator.textContent))) 

const clearButton = document.getElementById('clear');
clearButton.addEventListener('click', () => clearAll());

const backspaceButton = document.getElementById('backspace');
backspaceButton.addEventListener('click', () => deleteLast());

document.addEventListener("keydown", (event) => {
    let key = event.key;
    
    if (key.match(/^[0-9]|\./)) enterNum(key);
    if (key == 'Backspace') deleteLast();
    if (key == 'Escape') clearAll();
    if (key == 'Enter') enterOperator('=');

    if (key.match(/\*|\/|\+|\-/)) {
        event.preventDefault(); // For '/' key
        enterOperator(key);
    }
})