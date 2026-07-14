/*
Your calculator is going to contain functions for 

    add
    subtract
    multiply
    divide
start by creating functions for them and testing them in your browser’s console:

A calculator operation will consist of a number, an operator, and another number. 
For example, 3 + 5. Create three variables, one for each part of the operation. 
You’ll use these variables to update your display later.
Create a new function operate that takes an operator and two numbers and then 
calls one of the above functions on the numbers.
*/

// vars
let num1;
let num2;
let op;

// #region operator functions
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
    return num1/num2;
}
function operate(num1, num2, op){
    // if else block for checking op then passing args to correct method?
}
// endregion 
