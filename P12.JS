let num1 = 10;
let num2 = 0;
let operator = '/'; 
if (operator === '+') {
    console.log(num1 + num2);
} else if (operator === '-') {
    console.log(num1 - num2);
} else if (operator === '*') {
    console.log(num1 * num2);
} else if (operator === '/') {
    if (num2 !== 0) {
        console.log(num1 / num2);
    } else {
        console.log("Division by zero error");
    }
} else {
    console.log("Invalid operator");
}