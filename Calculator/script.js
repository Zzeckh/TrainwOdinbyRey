const calculator = {
    displayValue: '0',
    firstOperand: null,
    waitingForSecondOperand: false,
    operator: null,
};

function inputDigit(digit) {
    const { displayValue, waitingForSecondOperand } = calculator;
    if (waitingForSecondOperand === true) {
        calculator.displayValue = digit;
        calculator.waitingForSecondOperand = false;
    } else {
        calculator.displayValue = displayValue === '0' ? digit : displayValue + digit;
    }
}

function inputDecimal(dot) {
    if (calculator.waitingForSecondOperand === true) {
        calculator.displayValue = '0.';
        calculator.waitingForSecondOperand = false;
        return;
    }
    if (!calculator.displayValue.includes(dot)) {
        calculator.displayValue += dot;
    }
}

function handleOperator(nextOperator) {
    const { firstOperand, displayValue, operator } = calculator;
    const inputValue = parseFloat(displayValue);

    if (operator && calculator.waitingForSecondOperand) {
        calculator.operator = nextOperator === '=' ? null : nextOperator;
        return;
    }

    if (firstOperand == null) {
        calculator.firstOperand = inputValue;
    } else if (operator) {
        const result = calculate(firstOperand, inputValue, operator);
        calculator.displayValue = String(parseFloat(result.toFixed(7)));
        calculator.firstOperand = result;
    }

    if (nextOperator === '=') {
        calculator.waitingForSecondOperand = false;
        calculator.operator = null;
        calculator.firstOperand = null;
    } else {
        calculator.waitingForSecondOperand = true;
        calculator.operator = nextOperator;
    }
}

function calculate(firstOperand, secondOperand, operator) {
    if (operator === '+') return firstOperand + secondOperand;
    if (operator === '-') return firstOperand - secondOperand;
    if (operator === '*') return firstOperand * secondOperand;
    if (operator === '/') return firstOperand / secondOperand;
    return secondOperand;
}

function resetCalculator() {
    calculator.displayValue = '0';
    calculator.firstOperand = null;
    calculator.waitingForSecondOperand = false;
    calculator.operator = null;
}

function updateDisplay() {
    const display = document.querySelector('.display');
    display.value = calculator.displayValue;
}

updateDisplay();

const keys = document.querySelector('.keys');
keys.addEventListener('click', (event) => {
    const { target } = event;
    if (!target.matches('button')) return;

    if (target.classList.contains('digit')) {
        inputDigit(target.innerHTML);
        updateDisplay();
    }

    if (target.classList.contains('decimal')) {
        inputDecimal(target.innerHTML);
        updateDisplay();
    }

    if (target.classList.contains('operator')) {
        handleOperator(target.innerHTML);
        updateDisplay();
    }

    if (target.classList.contains('equal')) {
        handleOperator(target.innerHTML);
        updateDisplay();
    }

    if (target.classList.contains('clear')) {
        resetCalculator();
        updateDisplay();
    }
});