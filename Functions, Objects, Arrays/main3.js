// Functions


/*
Create a function called multiply that takes two numbers as arguments and returns their product.
*/

/*
function multiply(a,b){
    return a * b;
}

console.log(multiply(5,6));
*/

/*
Create a function called greet that takes a name as an argument
and returns a greeting message with the name.
*/

/*
function greet(name){
    return `Hello, ${name}`;
}
alert(greet("Maks"));
*/

/*
Create a function called calculateArea that takes the length and width 
of a rectangle as arguments and returns the area of the rectangle.
*/
/*
function calculateArea(width,length){
    return width * length;
}

alert(calculateArea(5,7));
*/

/*
Create a function called isEven that takes a number
as an argument and returns true if the number is even,
and false otherwise.
*/

/*
function isEven(num){
    if(num % 2 === 0){
        return true;
    }else{
        return false;
    }
}
alert(isEven(7));
*/

/*
Create a function called getFullName that takes two parameters:
firstName and lastName. Inside the function,
concatenate the two parameters with a space in between
and return the full name.
*/

/*
function getFullName(firstName,lastName){
    return firstName + " " + lastName;
}

alert(getFullName("Ashot","Sargsyan"));
*/

/*
Create a function called getMax that takes an array of numbers
as an argument and returns the maximum number in the array.
*/
/*
let array = [5,11,2,0,25,38,4,9];
function getMax(array){
    return Math.max(...array);
}
alert(getMax(array));
*/

/*
Create a function called isPalindrome that takes a string as an argument
and returns true if the string is a palindrome
(reads the same forwards and backward), and false otherwise.
*/

/*
function isPalindrome (str){
    if( str === str.split("").reverse().join("")){
        return true;
    }else{
        return false
    }
}

console.log(isPalindrome("level"));
*/

/*
Create a function called calculateAverage that takes an array of numbers
as an argument and returns the average of the numbers.
*/

/*
function calculateAverage(arr){
    if(arr.length === 0)return 0;
    const sum = arr.reduce((accumulator, current) => accumulator + current, 0);
    const def = sum / arr.length;
    return def;
}

console.log(calculateAverage([12,4,11]));
console.log(calculateAverage([]));
*/

/*
Create a function called getFactorial that takes a
number as an argument and returns the factorial of that number.
*/

/*
function getFactorial(number) {
    if (number === 0) return 1;
    let num = 1;
    for (let i = 1; i <= number; i++) {
        num *= i;  
    return num;
}

console.log(getFactorial(4));
*/

/*
Create a function called convertTemperature that takes a
temperature in Celsius as an argument and returns the equivalent
temperature in Fahrenheit. The conversion formula
is Fahrenheit = (Celsius * 9/5) + 32.
*/

/*
function convertTemperature(temp){
    return (temp * 9/5) + 32;
}

console.log(convertTemperature(100));
*/

//Objects 

//Create an empty object called a person.

//let person = {};

/*Add a property called name to the person object
and set its value to "John".
*/

/*
let person = {
    name: "John"
}

person.name = "John";
*/

//Add a property called age to the person object and set its value to 25.


//person.age = 25;

//Access and print the value of the name property from the person object.

/*
let person = {
    name: "John",
    age: 25
};

console.log(person.name);
*/

//Change the value of the age property in the person object to 30.
/*
let person = {
    name: "John",
    age: 25
};

person.age = 30;

console.log(person.age);
*/

/*
Create a function called getAge that takes an object
as a parameter and returns the value of the age property.
*/

/*
let person = {
    name: "John",
    age: 25
};

function getAge(person){
    return person.age;
}

console.log(getAge(person));
*/

/*
Create a function called changeName that takes an object
and a new name as parameters and changes the value of the name
property in the object to the new name.
*/

/*
let person = {
    name: "John",
    age: 25
};

let newName = "Ben";

function changeName(person,newName){
    person.name = newName;
};

changeName(person, newName);
console.log(person.name); 
*/

/*
Create a function called addProperty that takes an object,
a property name, and a value as parameters and adds a new property
to the object with the given name and value.
*/

/*
function addProperty(obj,propertyName,value){
    obj[propertyName] = value;
}

let person = { name:"John" };
addProperty(person,"age",25);
console.log(person.age);
*/

/*
Create a function called removeProperty that takes an object
and a property name as parameters and removes the property
with the given name from the object.
*/

/*
function removeProperty(obj,propertyName){
   delete obj[propertyName];
}

let person = {
    name:'John',
    age:25
};
removeProperty(person,"age");
console.log(person);
*/

/*
Create an object called a car with properties brand and model.
Assign any values of your choice to these properties.
Then, create a function called getCarDetails that takes
an object as a parameter and returns a string with the brand
and model of the car.
*/

/*
let car = {
    brand: "KIA",
    model:"Sorento"
};

function getCarDetails(obj){
    return obj.brand + " " + obj.model;
}
console.log(getCarDetails(car));
*/


// Arrays


/*
Create a function called getTotal that takes an array of numbers
as a parameter and returns the sum of all the numbers in the array.
*/

/*
function getTotal(arr){
   return arr.reduce((acc, curr) => acc + curr, 0);
}

let arr = [5,6,9,2];

console.log(getTotal(arr));
*/

/*
Create a function called getAverage that takes an array of numbers
as a parameter and returns the average of all the numbers in the array.
*/

/*
function getAverage(arr){
    const sum = arr.reduce((acc, curr) => acc + curr, 0);
    const average = sum / arr.length;
    return average;
}

let arr = [2,6,4];
console.log(getAverage(arr));
*/

/*
Create a function called getLargest that takes an array of numbers
as a parameter and returns the largest number in the array.
*/

/*
function getLargest(arr){
    return Math.max(...arr);
};

let arr = [2,4,14,22,7];
console.log(getLargest(arr));
*/

/*
Create a reverseArray function that takes an array as a parameter
and returns a new array with the elements in reverse order.
The original array should remain unchanged.
*/

/*
function reverseArray(arr){
    const arr1 = arr.slice();
    return arr1.reverse();
}

let arr = [2,4,6];
console.log(reverseArray(arr));
*/

/*
Create a function called mergeArrays that takes two arrays
as parameters and returns a new array that
contains all the elements from both arrays.
*/

/*
function mergeArrays(arr,arr1){
    return [...arr,...arr1];
};

let arr = [1,2,3,4];
let arr1 = [5,6];
console.log(mergeArrays(arr,arr1));
*/

/*
Create a function called getFullName that takes an object
with firstName and lastName properties as a parameter and
returns the person's full name as a string. 
*/ 

/*
function getFullName(arr){
    return arr.firstName + " " + arr.lastName;
}

let person = {
    firstName: "Ashot",
    lastName: "Sargsyan"
};

console.log(getFullName(person));
*/

/*
Create a function called multiplyByTwo that takes an
array of numbers as a parameter and returns a new array
with each number multiplied by two.
*/

/*
function multiplyByTwo(array){
    return array.map(num => num * 2);
}

let arr = [2,4,6,8];
console.log(multiplyByTwo(arr));
*/