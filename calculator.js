console.log("\n=======================");
console.log("     SIMPLE CALCULATOR ");
console.log("=======================");
// Calculator Project

let history = [];

// Function for addition
function add(a, b) {
    return a + b;
}

// Function for subtraction
function subtract(a, b) {
    return a - b;
}

// Function for multiplication
function multiply(a, b) {
    return a * b;
}

// Function for division
function divide(a, b) {
    if (b === 0) {
        return "Error: Cannot divide by zero";
    }
    return a / b;
}

// Function to show history
function showHistory() {
    console.log("\nCalculation History:");
    if (history.length === 0) {
        console.log("No calculations yet.");
    } else {
        history.forEach((item, index) => {
            console.log(`${index + 1}. ${item}`);
        });
    }
}

// Main calculator function
function calculator() {

    let running = true;

    while (running) {

        console.log("\n--- Simple Calculator ---");
        console.log("1. Add");
        console.log("2. Subtract");
        console.log("3. Multiply");
        console.log("4. Divide");
        console.log("5. Show History");
        console.log("6. Exit");

        let choice = prompt("Choose an option:");

        if (choice === "6") {
            running = false;
            console.log("Calculator closed.");
            break;
        }

        if (choice === "5") {
            showHistory();
            continue;
        }

        let num1 = Number(prompt("Enter first number:"));
        let num2 = Number(prompt("Enter second number:"));

        if (isNaN(num1) || isNaN(num2)) {
            console.log("Invalid number input.");
            continue;
        }

        let result;

        switch (choice) {
            case "1":
                result = add(num1, num2);
                history.push(`${num1} + ${num2} = ${result}`);
                break;

            case "2":
                result = subtract(num1, num2);
                history.push(`${num1} - ${num2} = ${result}`);
                break;

            case "3":
                result = multiply(num1, num2);
                history.push(`${num1} * ${num2} = ${result}`);
                break;

            case "4":
                result = divide(num1, num2);
                history.push(`${num1} / ${num2} = ${result}`);
                break;

            default:
                console.log("Invalid option.");
                continue;
        }

        console.log("Result:", result);
    }

    function showHistory(history) {
    console.log("\n--- Calculation History ---");

    if (history.length === 0) {
        console.log("No calculations yet.");
        return;
    }

    for (let i = 0; i < history.length; i++) {
        console.log(`${i + 1}. ${history[i]}`);
    }
    function clearHistory(history){
    history.length = 0;
    console.log("History cleared successfully.");
}
}function divide(a, b) {
    if (b === 0) {
        console.log("Error: Cannot divide by zero.");
        return null;
    }
    return a / b;
}console.log(`Result: ${result}`);
}
// Function to add two numbers
function add(a, b){
    return a + b;
}if (!isValidNumber(n1) || !isValidNumber(n2)) {
    console.log("❌ Invalid input. Please enter valid numbers only.");
    startCalculator();
    return;
}console.log(`✅ Result: ${result}`);
// Run the calculator
calculator();