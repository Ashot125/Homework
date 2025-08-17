/*
Exercise 1: Even or Odd
Write a JavaScript function that takes a number as 
an argument and returns "Even" if the number is even 
and "Odd" if the number is odd.

*/ 

/*
let num = Number(prompt("Number"));
function checkEvenOdd(num){
    if(num % 2 ===0){
        alert("Even")
    } else {
        alert("Odd")
    }
}

checkEvenOdd(num);
*/

/*
Exercise 2: Maximum of Two Numbers
Write a JavaScript function that takes two numbers as arguments
 and returns the maximum of the two numbers.
*/
/*
function maxOfTwo(a, b) {
    return Math.max(a,b);
}

alert(maxOfTwo(21,73));
*/

/*
Exercise 3: Area of a Rectangle
Write a JavaScript function that takes the width and height
 of a rectangle as arguments and
returns the area of the rectangle.
*/
/*
function areaOfRectangle(width, height) {
     return width * height
}
alert(areaOfRectangle(5,3));
*/

/*
Random Number Game
Write a JavaScript program that generates a random number 
between 1 and 100 and prompts the user to guess the number. 
The program should provide feedback to the user 
(e.g., "Too high" or "Too low") 
until the correct number is guessed.
*/

/*
 function generateRandomNumber (min,max) {
    const minCeiled = Math.ceil(min);
    const maxFloored = Math.floor(max);
    return Math.floor(Math.random() * (maxFloored-minCeiled + 1) +minCeiled);

};

function getPlayerGuess() {
    let guess;
    do {
        let input = prompt("Enter a number between 1 and 100:");
        if (input === null) {
            alert("GAME CANCELLED.");
            return null;
        }

        if (input.trim() === "") {
            alert("Input cannot be empty. Please enter a number.");
            continue;
        }

        guess = parseInt(input);

        if (isNaN(guess)) {
            alert("That's not a number! Please enter a valid number between 1 and 100.");
            guess = undefined;
        } else if (guess < 1 || guess > 100) {
            alert("Number must be between 1 and 100.");
            guess = undefined;
        }

    } while (guess === undefined);

  return guess;
}
  
function game() {
  let secretNumber = generateRandomNumber(1, 100);
  let attempts = 0;
  let score = 0;
   let guessedNumbers =[];

  while (attempts < 10) {
    let guess;

    do{
        guess=getPlayerGuess();
         if(guess === null){
            alert("Game cancelled by user.");
            return;
    }

    if(guessedNumbers.includes(guess)){
        alert("You already tried this number! Try a different one.");
        guess = undefined;
    }

    }while(guess === undefined);

    guessedNumbers.push(guess);
    attempts++;

    if (guess < secretNumber) {
      alert("Too low, try again!");
    } else if (guess > secretNumber) {
      alert("Too high, try again!");
    } else {
      alert("Congrats! You guessed the number!");
      score = 110 - (attempts * 10);
      break;
    }

  }

  if (attempts === 10&& guessedNumbers[guessedNumbers.length - 1] !== secretNumber) {
    alert("Sorry! You didn't guess the number. The number was " + secretNumber);
  }

  alert("Total attempts: " + attempts);
  alert("Your score: " + score);

}

do {
  game();
} while (confirm("Do you want to play again?"));
*/

/*
 Power Calculation
 Write a JavaScript function that calculates the
  result of raising a given base to a given exponent.
*/
/*
function power(base, exponent) {
    return base ** exponent;
}

alert(power(5,3));
*/

/*
Leap Year Check
Write a JavaScript function that determines whether a
given year is a leap year or not.
A leap year is a year that is divisible
by 4 but not divisible by 100 unless it is also divisible by 400.
*/
/*
function isLeapYear(year) {
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        alert("Year is a leap");
    } else {
        alert("Year is not leap");
    }
}

isLeapYear(1984);  
*/

/*
Calculator
Write a JavaScript function that takes two numbers 
and an operator (+, -, *, /) as input and 
performs the corresponding mathematical operation 
using the switch statement. Return the result of the calculation.
*/
/*
function calculator(num1, num2, operator) {
  switch (operator) {
    case '+':
      return num1 + num2;
    case '-':
      return num1 - num2;
    case '*':
      return num1 * num2;
    case '/':
      if (num2 === 0) {
        return "Error: Division by zero";
      }
      return num1 / num2;
    default:
      return "Error: Invalid operator";
  }
}


console.log(calculator(10, 2, '+')); 
console.log(calculator(10, 2, '-')); 
console.log(calculator(10, 2, '*')); 
console.log(calculator(10, 2, '/')); 
console.log(calculator(10, 0, '/')); 
console.log(calculator(10, 4, '%')); 
*/


/*
Prime Number Sum
Write a JavaScript function that finds the sum
of all prime numbers up to a given number.
*/
/*
function sumPrimes(limit) {
function isPrime(num) {
  if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

function sumPrimes(limit) {
  let sum = 0;
  for (let n = 2; n <= limit; n++) {
    if (isPrime(n)) {
      sum += n;
    }
  }
  return sum;
}


let limit = Number(prompt("Enter the upper limit:"));
alert("Sum of primes up to " + limit + " is " + sumPrimes(limit));

}
*/

/*
Pyramid Pattern
Write a JavaScript function that prints a pyramid pattern
of asterisks (*) based on a given number of rows.
For example, if the input is 5, the pattern should be:
*/

/*
function printPyramid(rows) {
  for (let i = 1; i <= rows; i++) {
    let spaces = ' '.repeat(rows - i);
    let stars = '*'.repeat(2 * i - 1);
    console.log(spaces + stars);
  }
}


printPyramid(5);
*/