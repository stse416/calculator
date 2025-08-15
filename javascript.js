// Global data variables
let num1;
let num2;
let operator;
let display = '0';


// Entry / Update
function updateDisplay() {
    function checkDefined(val) {
        if (!val) return '';
        return val;
    }

    if (num1) display = `${checkDefined(num1)} ${checkDefined(operator)} ${checkDefined(num2)}`.trimEnd();

    document.getElementById('display').innerText = display;
}

function enterNum(val) {
    if (operator) {
        if (num2) num2 = `${num2}${val}`;
        if (!num2) num2 = val;
    }

    else if (num1) num1 = `${num1}${val}`;
    if (!num1) num1 = val;

    updateDisplay();
}

function enterOperator(newOperator) {
    if (num2) {
        num1 = operate(operator, Number(num1), Number(num2));
        num2 = null;
    }
    if (!num1) num1 = 0;
    operator = newOperator;

    if(newOperator == '=') operator = null;
    
    updateDisplay();
}


// Calculations
const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => a / b;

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
numbers = [...document.getElementsByClassName('number')]
numbers.forEach(num => {
    num.addEventListener("click", () => {
        enterNum(num.innerText);
    })
});

operators = [...document.getElementsByClassName('operator')]
operators.forEach(operator => {
    operator.addEventListener("click", () => {
        enterOperator(operator.innerText);
    })
}) 