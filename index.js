                // 1. Functions (1–6)


// 1 Create a function greetUser(name) that prints 
// 'Welcome to Stackly, {name}'.
function greetUser(name){
    console.log("welcome to stackly, " + name);
}
greetUser("Gokulapati Rakesh");
// Output: welcome to stackly, Gokulapati Rakesh

// 2 Create a function calculateSalary(basic, bonus) and return 
// the total salary.
function calculateSalary(basic, bonus){
    return basic + bonus;
}
let totalSalary = calculateSalary(50000, 10000);
console.log("Total Salary: " + totalSalary);
// Output: Total Salary: 60000

// 3 Create a function checkEvenOdd(num) that returns 'Even' or 
// 'Odd'.
function CheckEvenodd(num){
    if (num % 2 == 0){
        return "Even";
    }else{
        return "Odd";
    }       
}
var result = CheckEvenodd(7);
console.log("the number is" + result);
// Output: the number is Odd

// 4 Create a function findMax(a,b,c) that returns the largest number.
function findmax(a,b,c){
    if (a>b){
        console.log(a + " is the largest number");
    }else if (b>c){
        console.log(b + " is the largest number");
    }else{
        console.log(c + " is the largest number");  
    }
}
findmax(10,20,50);
// output: 50 is the largest number
// 5 Create a function calculateGST(price) that 
// returns price + 18% GST.
function calculateGST(price){
    return price +(price * 0.18);
}
let totalprice = calculateGST(100);
console.log("Total price with GST: " + totalprice);
// Output: Total price with GST: 118

// 6 Create a function login(username,password) that 
// checks if username = 'admin' and password =
// '1234'.
function login(username,password){
    if (username === "admin" && password === "1234"){
        console.log("Login successful");
    }else{
        console.log("Invalid username or password");
    }   
}
login("admin","1234");
// Output: Login successful


            // 2. Default Parameters (7–9)
        
// 1 Create a function createEmployee(name, role='Trainee') 
// and print employee details.
function Createemployee(name,role = "trainee"){
    console.log("Employee Name: " + name);
    console.log("Employee Role: " + role);
}
Createemployee("Rakesh");
// Output: Employee Name: Rakesh
//         Employee Role: trainee

// 2 Create a function calculateDiscount(price, discount=10).
function calculateDiscount(price, discount = 10){
    return price - (price * (discount / 100));
}
let discountedPrice = calculateDiscount(100, 20);
console.log("Discounted Price: " + discountedPrice);
// Output: Discounted Price: 80


// 3 Create a function orderFood(item, quantity=1).
function orderFood(item,quantity=1){
    console.log("Ordered " + quantity + " " + item);
}
orderFood("Pizza", 2);
// Output: Ordered 2 Pizza

                    // 3. Scope (10–12)

// 1 Create a variable company = 'Stackly' outside a function 
// and access it inside a function.
var company = "stackly";
function companyname(){
    console.log("Company name: " + company);
}
companyname();
// Output: Company name: stackly

// 2 Create a block using if(true) and test var, let, 
// const scope behavior.
if (true){
    var x = "var variable";
    let y = "let variable";
    const z = "const variable";
    console.log(x); 
    console.log(y); 
    console.log(z); 
}   
// output
    // var variable
    // let variable
    // const variable
// 3 Create a function where a variable inside the function
//  cannot be accessed outside.
function testScope(){
    var localVar = "I am local";
    console.log(localVar);
}       
testScope();
// Output: I am local

                // 4. Hoisting (13–15)

// 1 Print a variable before declaring using var and observe output
console.log(variable);
 // Output: undefined
 var variable = "I am a var variable";
  
 // 2 Try printing let variable before declaration and check error.
// console.log(letVariable);
// output
    // index.js:139 Uncaught ReferenceError: letVariable is not 
    // defined

// 3 Create a function call before function declaration and 
// observe behavior.
sayHello();
function sayHello(){
    console.log("Hello, World!");
}
// Output: Hello, World!

                // 5. Function Types (16–18)

// 1 Write a named function that prints 'Named Function Example'.
function NamedFunction(){
    console.log("name function example " );
    }
NamedFunction();
// output: name function example

// 2 Write an anonymous function stored in a variable to multiply
//  two numbers.
let multiply = function(a,b){
    return a *b;
}
let product = multiply(5, 3);
console.log("Product: " + product);
// Output: Product: 15

// 3 Write an arrow function that returns square of a number.
let square = (x) => x * x;
console.log("Square: " + square(5));
// Output: Square: 25

// 6. Callback & Higher Order Functions (19–22)
// 1 Create a function processData(callback) and call the callback.
function processdata(callback){
    console.log("Processing data...");
    callback();

}
function callback(){
    console.log("Callback function called");
}
processdata(callback);
// Output: Processing data...
//         Callback function called

// 2 Create a function calculate(a,b,operation) 
// where operation is callback for add/sub.
function calculate(a, b, operation) {
    return operation(a, b);  
}
function add(x, y) {
    return x + y;
}
function subtract(x, y) {
    return x - y;
}
console.log(calculate(5, 3, add));     
 // Output: 8
console.log(calculate(5, 3, subtract));
 // Output: 2


// 3 Create a callback function that prints 'Task Completed'
//  after a calculation.
function performTask(callback) {
    console.log("Performing task...");
    callback();
}
function taskCompleted() {
    console.log("Task Completed");
}
performTask(taskCompleted);
// Output: Performing task...
//         Task Completed

// 4 Create a function that accepts a callback and prints user data.
function getUserData(callback) {
    let userData = {
        name: "Rakesh",
        age: 30,
        email: "Rakesh@gmail.com"
    };
    callback(userData);
}
function printUserData(data) {
    console.log("User Data:");
    console.log("Name: " + data.name);
    console.log("Age: " + data.age);
    console.log("Email: " + data.email);
}
getUserData(printUserData);
// Output: User Data:
//         Name: Rakesh
//         Age: 30
//         Email: Rakesh@gmail.com

                // 7. Currying (23–24)

// 1 Create a curried function add(a)(b)(c) that returns sum.
function add(a){
    return function(b){
        return function(c){
            return a + b + c;
        }
    }   
}
let sum = add(2)(3)(4);
console.log("Sum: " + sum);
// Output: Sum: 9

// 2 Create a curried function multiply(a)(b)(c).
function multiplys(a){
    return function(b){
        return function(c){
            return a * b * c;
        }
    }   
}
let products = multiplys(2)(3)(4);
console.log("Product: " + products);
// Output: Product: 24


                // 8. IIFE (25–26)

// 1 Write an IIFE that prints 'Website Loaded'.
(function(){
    console.log("Website Loaded");
}
)();
// Output: Website Loaded

// 2 Create an IIFE that calculates discount price of a product.
let discountedPrices = (function(price, discount){
    return price - (price * (discount / 100));
})(100, 20);
console.log("Discounted Price: " + discountedPrices);
// Output: Discounted Price: 80


            // 9. Generator Functions (27–28)
// 1 Create a generator that yields 3 random discount coupons.
function* generateCoupons() {
    yield "DISCOUNT10";
    yield "DISCOUNT20";
    yield "DISCOUNT30";
}
const couponGenerator = generateCoupons();
console.log(couponGenerator.next().value);
console.log(couponGenerator.next().value);
console.log(couponGenerator.next().value);
// Output: DISCOUNT10
//         DISCOUNT20
//         DISCOUNT30

// 2 Create a generator that yields 3 motivational messages for
//  developers.
function* motivationalMessages() {
    yield "Keep coding, keep improving!";
    yield "Every bug is an opportunity to learn!";
    yield "Code is like humor. When you have to explain it, it’s bad.";
}
const messageGenerator = motivationalMessages();
console.log(messageGenerator.next().value);
console.log(messageGenerator.next().value);
console.log(messageGenerator.next().value);
// Output: Keep coding, keep improving!
//         Every bug is an opportunity to learn!
//         Code is like humor. When you have to explain it, it’s bad.

            // 10. Spread Operator (29–31)

// 1 Merge two arrays [1,2,3] and [4,5,6] using spread.
let array1 = [1, 2, 3];
let array2 = [4, 5, 6];
let mergedArray = [...array1, ...array2];
console.log("Merged Array: " + mergedArray);
// Output: Merged Array: 1,2,3,4,5,6

// 2 Clone an array [10,20,30] using spread operator.
let originalArray = [10, 20, 30];
let clonedArray = [...originalArray];
console.log("Cloned Array: " + clonedArray);
// Output: Cloned Array: 10,20,30
// 3 Merge two objects: {name:'John'} and {role:'Developer'}.
let object1 = { name: 'John' };
let object2 = { role: 'Developer' };
let mergedObject = { ...object1, ...object2 };
console.log("Merged Object: ", mergedObject);
// Output: Merged Object:  {name: 'John', role: 'Developer'}

                // 11. Rest Operator (32–34)


// 1 Create a function sumAll(...numbers) that returns total sum.
function sumAll(...numbers){
    return numbers.reduce((acc, curr) => acc + curr, 0);
}
let totalSum = sumAll(1, 2, 3, 4);
console.log("Total Sum: " + totalSum);
// Output: Total Sum: 10

// 2 Create a function that prints first argument and rest
//  arguments separately.
function printArguments(first, ...rest){
    console.log("First Argument: " + first);
    console.log("Rest Arguments: " + rest);
}
printArguments("Hello", "World", "JavaScript");
// Output: First Argument: Hello
//         Rest Arguments: World,JavaScript

// 3 Create a function that accepts multiple product prices and
//  returns total bill.
function calculateTotalBill(...prices){
    return prices.reduce((acc, curr) => acc + curr, 0);
}
let totalBill = calculateTotalBill(100, 200, 300);
console.log("Total Bill: " + totalBill);
// Output: Total Bill: 600


                // 12. Destructuring (35–38)

// 1 Destructure array [10,20,30,40] into variables.
let array = [10, 20, 30, 40];
let [a, b, c, d] = array;
console.log("a: " + a);
console.log("b: " + b);
console.log("c: " + c);
console.log("d: " + d);
// Output: a: 10
//         b: 20
//         c: 30
//         d: 40

// 2 Destructure object {name:'Naveen', role:'Developer',
//  salary:40000}.
let employee = { name1: 'Naveen', role: 'Developer', salary: 40000 };
let { name1, role, salary } = employee;
console.log("Name: " + name1);
console.log("Role: " + role);
console.log("Salary: " + salary);  
// Output: Name: Naveen
//         Role: Developer
//         Salary: 40000

// 3 Extract first and last element from array using destructuring.
let numbers = [1, 2, 3, 4, 5];
let [first, , , , last] = numbers;
console.log("First: " + first);
console.log("Last: " + last);
// Output: First: 1
//         Last: 5

// 4 Destructure nested array [1,2,[3,4]].
let nestedArray = [1, 2, [3, 4]];
let [x1, y, [z1, z2]] = nestedArray;
console.log("x1: " + x1);
console.log("y: " + y);
console.log("z1: " + z1);
console.log("z2: " + z2);
// Output: x: 1
//         y: 2
//         z1: 3
//         z2: 4


                        // 13. Array Manipulation (39–40)

// 1 Create an array [1,2,3,4,5] and perform push, pop, shift, unshift.
let arr = [1, 2, 3, 4, 5];
arr.push(6);
console.log("After push: " + arr);
arr.pop();
console.log("After pop: " + arr);
arr.shift();
console.log("After shift: " + arr);
arr.unshift(0);
console.log("After unshift: " + arr);
// Output: After push: 1,2,3,4,5,6
//         After pop: 1,2,3,4,5
//         After shift: 2,3,4,5
//         After unshift: 0,2,3,4,5

// 2 Use splice() to replace 40,50 with 4,5 in [1,2,3,40,50,6].
let arr2 = [1, 2, 3, 40, 50, 6];
arr2.splice(3, 2, 4, 5);
console.log("After splice: " + arr2);
// Output: After splice: 1,2,3,4,5,6
