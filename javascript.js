
// #region Constants
// vars
let num1 = "";
let num2 = "";
let op = "";
let newCalculation = false;

//  DOM elements
const display = document.querySelector("#display");
const numberButtons = document.querySelectorAll(".number");
const operatorButtons = document.querySelectorAll(".operator");
const clearButton = document.querySelector(".clear");
const equalsButton = document.querySelector(".equals");
// endregion

// #region Operator functions
function add (num1, num2) {
    return num1+num2;
}
function subtract (num1, num2) {
    return num1-num2;
}
function multiply (num1, num2) {
    return num1*num2;
}
function divide (num1, num2) {
    if(num2 === 0){
        return "You can't divide by 0!!";
    }
    return num1/num2;
}
function operate(op, num1, num2){
    num1 = Number(num1);
    num2 = Number(num2);
    let result;
    switch(op){
        case "+":
            result =  add(num1, num2);
            break;
        case "-":
            result = subtract(num1, num2);
            break;
        case "*":
            result = multiply(num1, num2);
            break;
        case "/":
            result = divide(num1, num2);
            break;
    }
    return formatNumber(result);
}
// endregion 

// #region Click handlers

numberButtons.forEach(button => {
    button.addEventListener("click", handleNumberClick);
});

operatorButtons.forEach(button => {
    button.addEventListener("click", handleOperatorClick);
});

clearButton.addEventListener("click", handleClearClick);

equalsButton.addEventListener("click", handleEqualsClick);
// endregion


// #region Functions

function handleNumberClick(event){
    const digit = event.target.textContent;

    if(newCalculation){
        num1="";
        newCalculation = false;
    }

    if(op === ""){
        num1 += digit;
        display.textContent = num1;
    }else{
        num2 += digit;
        display.textContent = num2;
    }
}

function handleOperatorClick(event){
    const operator = event.target.textContent;

    // no num1 - ignore
    if(num1 === ""){
        return;
    }


    // handle subsequent operator click (evaluate + update operator)
    if(num2 !== ""){
        num1 = operate(op, num1, num2).toString();
        display.textContent = num1;
        num2 = "";
    }

    op = operator;
    
}

function handleClearClick(event){
    num1="";
    num2="";
    op="";
    display.textContent = "0";
    newCalculation = false;
}

function handleEqualsClick(event){
    // validate input
    if (num1 === "" || num2 === "" || op === ""){
        return;
    }
    // calculate result and display
    let result = operate(op, num1, num2);
    display.textContent = result;

    // prepare for further actions
    num1 = "";
    num2 = "";
    op = "";
    newCalculation = true;
}


function formatNumber(num){
    // handle error messages
     if (typeof num === "string") {
        return num;
    }

    return Number(num.toFixed(2));
}
// #endregion
