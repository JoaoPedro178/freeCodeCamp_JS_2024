// const numbers = [5, 4, 3, 2, 1];

// numbers.push(7, 8, 9);
// console.log(numbers);

// numbers.unshift(25, 24);
// console.log(numbers);

// numbers.splice(1, 0, 25, 24);
// console.log(numbers);

// const numbers = [5, 4, 3, 2, 1, 3];

// const indexOfThree = numbers.indexOf(3);
// console.log(indexOfThree);
// console.log(numbers[indexOfThree]);

// const lastIndexOf = numbers.lastIndexOf(3);
// console.log(lastIndexOf);

// const indexOfTen = numbers.lastIndexOf(10);
// console.log(indexOfTen);
// console.log(numbers[indexOfTen]);

// if (indexOfTen === -1){
//     console.log('10 was not found in the array')
// }

// if (!numbers.includes(10)){
//     console.log('10 is not found in the array');
// }

// const employees = [
//     {
//         id: 1,
//         name: 'Jim'
//     },
//     {
//         id: 2,
//         name: 'Michael Scott'
//     },
//     {
//         id: 3,
//         name: 'Pam'
//     }
// ]

// const employee = employees.find(function(e){
//     return e.name === 'Jim'
// });

// const employee = employees.find((e) => e.name === 'Jim');

// console.log(employee);

// function add(num1, num2) {
//     return num1 + num2
// }

// const add = (num1, num2) => num1 + num2;

// const numbers = [1, 2, 3, 4, 5];

// const lastElement = numbers.pop();
// console.log(`lastElement: ${lastElement}`);

// const firstElement = numbers.shift();
// console.log(`firstElement: ${firstElement}`);

// const middleElement = numbers.splice(Math.floor(numbers.length / 2), 1);
// console.log(middleElement);

// const numbers = [1, 2, 3, 4, 5];

// while (numbers.length > 0){
//     numbers.pop();
// }

// numbers.length = 0;
// console.log(numbers);

// const deletedNumbers = numbers.splice(0, numbers.length);

// console.log(`deletedNumbers: ${deletedNumbers}`);

// let numbers = [1, 2, 3, 4, 5];
// numbers = [];

// const exampleNumbersA = [1, 2, 3];
// const exampleNumbersB = [4, 5, 6];

// const combinedArray = exampleNumbersA.concat(exampleNumbersB);
// console.log(combinedArray);

// const firstSlice = combinedArray.slice(0, 4);
// console.log(firstSlice);

// const exampleNumbersA = [1, 2, 3];
// const exampleNumbersB = [4, 5, 6];

// let combined = [...exampleNumbersA, 9, ...exampleNumbersB, 10];
// console.log(combined);

// let a = [1, 2];
// let b = [...a];

// const numbers = [1, 2, 3, 4, 5];

// for (let number of numbers){
//     console.log(number);
// }

// number3 = numbers.forEach((number, index) => console.log(`At index, ${index}: ${number}`));

// const numbers = [1, 2, 3, 4, 5];
// const joinedNumbers = numbers.join(', ');
// console.log(joinedNumbers);

// const courseName = 'JavaScript for Begginers';

// const lowercaseCourseName = courseName.toLocaleLowerCase();
// const parts = lowercaseCourseName.split(' ');

// const parts = courseName
//     .toLocaleLowerCase()
//     .split(' ');

// const urlSlug = parts.join('-');
// console.log(urlSlug);

// let characters = ['c', 'd', 'b', 'a'];
// characters.sort();
// characters.reverse();
// console.log(characters);

// let employees = [
//     {id: 1, name: 'Jen'},
//     {id: 2, name: 'Steven'},
//     {id: 3, name: 'Andrew'},
//     {id: 4, name: 'Terry'}
// ];

// employees.sort((a, b) => {
//     const lowerCaseA = a.name.toLowerCase();
//     const lowerCaseB = b.name.toLowerCase();

//     if (lowerCaseA < lowerCaseB) return -1;
//     if (lowerCaseA > lowerCaseB) return 1;
//     return 0;
// });

// console.log(employees);

// const numbers = [2, 4, 6, 8, 10];

// const areAllEven = numbers.every((number) => {
//     return number % 2 === 0;
// });

// console.log(`areAllEven: ${areAllEven}`);

// const numbers = [1, 3, 5, 8, 11];
// const hasOneEvenNumber = numbers.some(number => number % 2 === 0);

// console.log(`hasOneEvenNumber: ${hasOneEvenNumber}`);

// const numbers = [1, 2, 3, 4, 5, 6];
// const evenNumbers = numbers.filter(number => number % 2 === 0);
// console.log(evenNumbers);

// const employees = [
//     {id: 1, name: 'Alice', role: 'Developer'},
//     {id: 2, name: 'Bob', role: 'Designer'},
//     {id: 3, name: 'Charlie', role: 'Developer'},
//     {id: 4, name: 'Daniele', role: 'Manager'}
// ]

// const developers = employees.filter(employee => employee.role === 'Developer');

// console.log(developers);

// const numbers = [1, 2, 3, 4];
// const multipliedByTwo = numbers.map(number => number * 2);
// console.log(multipliedByTwo);

// const characters = ['a', 'b', 'c', 'd'];
// const upperCaseCharacters = characters.map(character => character.toUpperCase());
// console.log(upperCaseCharacters);

// const employees = [
//     {id: 1, name: 'Alice', email: 'AliCe@gmail.com'},
//     {id: 2, name: 'Bob', email: 'STeVen@gmail.com'},
//     {id: 3, name: 'Charlie', email: 'Joe@gmail.com'}
// ]

// const updatedEmployees = employees.map(employee => ({
//     ...employee,
//     email: employee.email.toLowerCase()
// }));

// console.log(employees);
// console.log(updatedEmployees);

// const numbers = [1, 10, 5, 14];
// let sum = 0;

// for (const num of numbers)
//     sum += num;

// console.log(`Total sum: ${sum}`);

// const sum = numbers.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
// console.log(`Total sum: ${sum}`);

