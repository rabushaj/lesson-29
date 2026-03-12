var programmingLanguages = ["JavaScript", "Python", "Java"];
console.log(programmingLanguages)
console.log(programmingLanguages[1]) // JavaScript

programmingLanguages.push("C++");
console.log(programmingLanguages) 

programmingLanguages.pop();
console.log(programmingLanguages)

programmingLanguages.unshift("C#");
console.log(programmingLanguages);

programmingLanguages.shift();
console.log(programmingLanguages);

programmingLanguages.splice(0, 2, "Ruby");
console.log(programmingLanguages);

console.log(Math.random()*5);
console.log(Math.floor*(Math.random()*5));


//----------------------- array destructuring -----------------------
var students = ["John", "Drin"]

var [s1, s2] = students;
console.log(s1); // John
console.log(s2); // Drin

var places = ["London", "Paris", "New York", "Berlin"];
var[firstPlace, , thirdPlace] = places;
console.log(thirdPlace); // New York

var numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
var [first, second, ...rest] = numbers;

console.log(first); 
console.log(second);
console.log(rest);