//Functions - A function is a reusable block of code that performs particular Task.
//Imagine, if we writing a function for banking
function moneyDeposit(){
    console.log("Money is Deposited Successfully.");
}
moneyDeposit();
/**
 * Syntax of Function
 * function - Keyword to declare it as function.
 * moneyDeposit - Function Name
 * () - Place for parameters
 * {} - Function body
 * moneyDeposit() - It executes the function.
 */

//Parameters and Arguments - Instead of writing function for different amount every time. we can write one function through parameters we can pass different values.
function depositMoney(amount){
    console.log("Deposited money: " + amount);
}
//Arguments are the actual values supplied when calling a function
//parameters are the function that receives values.
depositMoney(750);
depositMoney(1050);

//We can also pass multiple parameters and arguments to a function.
function addNumbers(a,b){ //Here a and b are parameters.
    return a+b;
}
console.log(addNumbers(3,5)); //Here, 3 and 5 are arguments.
console.log(addNumbers(30,50)); //80

//return statement
function addNumber(x,y){
    console.log(x+y);
}
let result = addNumber(4,6); //10
console.log(result); //unDefined. because, console.log doesn't send the value back to the place where the function was called.
//Although, the function has no return so, it returns undefined automatically.

function addNumb(c,d){
    return c+d;
}
let output = addNumb(5,6);
console.log(output); //11
//The main thing is once return executes, the function stops.

//Function Hoisting - We can call function first, then we can declare the function.
greet(); //First, we calls the function name

function greet(){
    console.log("I welcomes You.");
}

//Function Expression - We can create a function and store it inside a variable.
const welcome = function(){
    console.log("I welcome this function.");
}

welcome();
/**
 * welcome is the variable it is assigned to a function
 * function() - Without name it is anonymous function
 * {} - Function body
 */


//But function hoisting not work in function expression. because, let and const both variables are can't be accessed before the initialization.

//Anonymous Functions - It is a function without a name.
const calculate = function(a,b){
    return a+b;
}  
//we are storing it inside the variable calculate. 

console.log(calculate(10,20)); //30
//In many cases, we don't need to create a separate function, we can directly pass a function when it is needed.

//Default Parameters - Calling a function without passing any value, it will take the default value.
function greets(name){
    console.log("hello " + name);
}
greets(); //Hello undefined. because, we didn't pass any value to the function. But, if we pass any value, it will print that value.


