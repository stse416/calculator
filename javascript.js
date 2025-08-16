// Global data variables
let num1;
let num2;
let operator;
let displayText;
let decimalPressed = false;
let startNewCalc = false;

const display = document.getElementById('display');


// Entry / Update
function updateDisplay() {
    function checkDefined(val) {
        if (typeof(val) == 'undefined' || val == null) return '';
        return val;
    }

    if (num1 || num1 == 0) displayText = `${num1} ${checkDefined(operator)} ${checkDefined(num2)}`.trimEnd();
    if (num1 == '') displayText = '0';

    display.textContent = displayText;
}

function enterNum(val) {
    if (val == '.' && decimalPressed == true) return;
    if (val == '.') {
        decimalPressed = true;
        document.getElementById('decimal').classList.add('unavailable');
    }
    if (startNewCalc) clearAll();

    if (operator) {
        if (num2) num2 = `${num2}${val}`;
        if (!num2) num2 = val;
    }

    else if (num1) num1 = `${num1}${val}`;
    else if (!num1) num1 = val;

    updateDisplay();
}

function deleteLast() {
    if (num2) num2 = String(num2).slice(0, -1);
    else if (operator) operator = null;
    else if (!operator) num1 = String(num1.slice(0, -1));

    updateDisplay();
}

function enterOperator(newOperator) {
    if (num2) {
        if (newOperator == '=') startNewCalc = true;
        num1 = operate(operator, Number(num1), Number(num2));
        num2 = null;
    }

    if (!num1) num1 = 0;
    
    operator = newOperator;
    if(newOperator == '=') operator = null;
    
    decimalPressed = false;
    document.getElementById('decimal').classList.remove('unavailable');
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
        case 'x' || '*': return multiply(a, b);
        case '÷': return divide(a, b);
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