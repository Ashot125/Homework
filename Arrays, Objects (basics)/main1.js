//Write a JavaScript program to list the properties of a JavaScript object.

/*
let student = {
  name: "David Rayy",
  sclass: "VI",
  rollno: 12
};

console.log(Object.keys(student));
*/

//Write a JavaScript program to delete the rollno property from the following object.

/*
let student = {
  name: "David Rayy",
  sclass: "VI",
  rollno: 12
};

delete student.rollno;
console.log(student);
*/


//Write a JavaScript program to get the length of a JavaScript object


/*
let student = {
  name: "David Rayy",
  sclass: "VI",
  rollno: 12
};

console.log(Object.keys(student).length);
*/

/*
 Write a function that gets the object and key as arguments
 and checks if the key exists in the object.
*/

/*
function objectKey(obj,key){
    return obj.hasOwnProperty(key)
}

let student = {
  name: "David Rayy",
  sclass: "VI",
  rollno: 12
};

console.log(objectKey(student, "name")); 
console.log(objectKey(student, "gender"));
*/

/*
Write a JavaScript program to display the reading status
(i.e. display book name, author name, and reading status)
of the following books.
Use the alert function for this task
*/

/*
 let library = [ 
   {
       author: 'Bill Gates',
       title: 'The Road Ahead',
       readingStatus: true
   },
   {
       author: 'Steve Jobs',
       title: 'Walter Isaacson',
       readingStatus: true
   },
   {
       author: 'Suzanne Collins',
       title:  'Mockingjay: The Final Book of The Hunger Games', 
       readingStatus: false
   }];

library.forEach(book => {
    let status = book.readingStatus ? "Already read" : "Not read yet";
    alert(`Title: ${book.title}\nAuthor: ${book.author}\nStatus: ${status}`);
});
*/

/*
 From Pairs. Write a method that returns an object composed of key-value pairs.
 EX: Input [[a,2], [b,4], [c,6]] => Output {a: 2, b: 4, c: 6
*/

/*
function fromPairs(pairs) {
  let obj = {};
  for (let [key, value] of pairs) {
    obj[key] = value;
  }
  return obj;
}

console.log(fromPairs([['a', 2], ['b', 4], ['c', 6]]));
*/

/*
Compact. Write a method that clears the array from all unnecessary
elements, like false, undefined, empty strings, zero, and null.
*/

/*
let arr =  [1,2, null, 3, undefined, 4, false] ;

let result = arr.filter(item => Boolean(item));


console.log(result);
*/


/*
Unique. Write a method that returns a duplicate-free array
*/

/*
let array  = [1,2,2,3,4,5,6,6];

let uniqueArr = [...new Set(array)];

console.log(uniqueArr);
*/

/*
Write a function to create a new array from the given one but with the reversed order.
*/

/*
let arr = [1,2,3,4,5,6];
let result = arr.slice().reverse();

console.log(result);
*/


/*
Write a program that creates two objects ‘A’ and ‘B’
from the given array, A object should collect items
whose team is ‘A’, and the B object should collect items
whose team is ‘B’ 
*/


/*
let teamsData = [
            { team: 'A', name: 'John', score: 12 },
            { team: 'B', name: 'Mary', score: 13 },
            { team: 'A', name: 'Karine', score: 15 },
            { team: 'A', name: 'Aram', score: 34 },
            { team: 'B', name: 'Davit', score: 12 },
            { team: 'B', name: 'Tigran', score: 39 },
            { team: 'A', name: 'Gayane', score: 9 },
            { team: 'B', name: 'Elina', score: 12 },
];

let A = {};
let B = {};


teamsData.forEach(item => {
  if (item.team === 'A') {
    A[item.name] = item.score;
  } else if (item.team === 'B') {
    B[item.name] = item.score;
  }
});

console.log('A =', A);
console.log('B =', B);
*/

