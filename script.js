// Get the display input element
const display = document.getElementById('display');
let currentInput = '';
let operator = null;
let firstOperand = null;
let waitingForSecondOperand = false;

// Function to reset the display on 'AC' press
function clearDisplay() {
    currentInput = '';
    operator = null;
    firstOperand = null;
    waitingForSecondOperand = false;
    display.value = '0';
}

// Function to handle number button clicks
function appendNumber(number) {
    if (display.value === '0' || waitingForSecondOperand) {
        // Start a new number or clear the previous result/operand
        currentInput = number.toString();
        waitingForSecondOperand = false;
    } else {
        // Append to the current number
        currentInput += number.toString();
    }
    // Update the display
    display.value = currentInput;
}

// Function to handle the decimal point
function appendDecimal(dot) {
    // Only allow one decimal point per number
    if (!currentInput.includes(dot)) {
        currentInput += dot;
    }
    display.value = currentInput;
}

// Function to handle operator button clicks (+, -, *, /)
function appendOperator(nextOperator) {
    const inputValue = parseFloat(currentInput);

    // If there's no first operand yet, set the current input as the first operand
    if (firstOperand === null) {
        firstOperand = inputValue;
    } else if (operator) {
        // If an operator is already set, calculate the result before setting the new one
        const result = calculate(firstOperand, operator, inputValue);
        firstOperand = result;
        currentInput = result.toString();
        display.value = result;
    }

    // Set the new operator and flag that we are ready for the next number
    waitingForSecondOperand = true;
    operator = nextOperator;
}

// Function to perform the actual arithmetic calculation
function calculate(op1, op, op2) {
    switch (op) {
        case '+':
            return op1 + op2;
        case '-':
            return op1 - op2;
        case '*':
            return op1 * op2;
        case '/':
            if (op2 === 0) {
                // Prevent division by zero
                return 'Error';
            }
            return op1 / op2;
        default:
            return op2;
    }
}

// Function to handle the '=' button click
function calculateResult() {
    if (operator === null || waitingForSecondOperand) {
        // If no full expression exists, do nothing
        return;
    }

    const secondOperand = parseFloat(currentInput);
    const result = calculate(firstOperand, operator, secondOperand);
    
    // Display the result
    currentInput = result.toString();
    display.value = result;

    // Reset state for a new calculation starting from the result
    firstOperand = result;
    operator = null;
    waitingForSecondOperand = false;
}

// Function to remove the last character (DEL button)
function backspace() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
        display.value = currentInput;
    } else {
        // If only one character or empty, reset to '0'
        clearDisplay();
    }
}

// Initialize the display on load
document.addEventListener('DOMContentLoaded', () => {
    clearDisplay();
});