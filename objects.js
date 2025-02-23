// const dog = {
//     name: 'Max',
//     breed: 'Dachshund',
//     age: 5,
//     weightInPounds: 12,
//     eat: function() {
//         console.log('Chomp!');
//     },
//     bark() {
//         console.log('Woof!');
//     }
// }

// const anotherDog = {
//     name: 'Marley',
//     breed: 'Chocolate Lab',
//     age: 3,
//     weightInPounds: 60,
//     eat: function() {
//         console.log('Chomp');
//     },
//     bark() {
//         console.log('Woof');
//     }
// }

// function getDog(name, breed, age, weightInPounds){
//     return {
//         name,
//         breed,
//         age,
//         weightInPounds,
//         eat() {
//             console.log('Chomp!');
//         },
//         bark() {
//             console.log('Woof!');
//         }
//     }
// }

// const anotherDog = getDog('Marley', 'Chocolate Lab', 3, 60);
// console.log(anotherDog);

// function Dog(name, breed, age, weightInPounds) {
    // this = {}

    // Add properties to this
    // this.name = name;
    // this.breed = breed;
    // this.age = age;
    // this. weightInPounds = weightInPounds;

    // this.eat = function() {
    //     console.log(this.name + ': Chomp!');
    // }

    // this.bark = function() {
    //     console.log(this.name + ': Woof!');
    // }

    // return this;
// }

// const anotherDog = new Dog('Marley', 'Lab', 3, 60);
// console.log(anotherDog);

// const person = {
//     name: 'Steven'
// }

// console.log(person);

// person.favoriteFood = 'tacos';
// console.log(person);

// person['favoriteIceCream'] = 'chocolate';

// delete person.favoriteIceCream;
// console.log(person);

// person.eat = function() {
//     console.log('start eating');
// }

// person.eat();

// person = {};

// const person = {
//     name: 'Steven'
// }

// console.log( person.constructor );

// let newObj = {};
// let newObj = new Object();

// new String(); // 'Steven'
// new Boolean(); // true, false
// new Number(); // 1, 2, 3

// function add(num1, num2) {
//     return num1 + num2;
// }

// const n = add;

// console.log(n(2, 2));

// console.log(add.length);

// function Programmer(name) {
//     this.name = name;
//     this.writeCode = function() {
//         console.log("Code in JavaScript");
//     }
// }

// console.log(Programmer.length);
// console.log(Programmer.constructor);

// const Programmer = new Function('name',`
//     this.name = name;
//     this.writeCode = function() {
//         console.log("Code in JavaScript");
//     }
// `);

// const newProgrammer = new Programmer('Joao');

// newProgrammer.writeCode();

// Primitive values are copied by their value
// let a = 10;
// let b = a;

// a = 20;

// console.log(a); // 20
// console.log(b); // 10

// Objects are copied by reference

// let a = { value: 20 };
// let b = a;

// a.value = 100;

// console.log(a);
// console.log(b);

// let numbers = [1, 2, 3, 4, 5];
// for (const elements of numbers) {
//     console.log(elements);
// }

// const dog = {
//     name: 'Max',
//     age: 5,
//     eyeColor: 'blue'
// }

// for (const key in dog) {
//     console.log(dog[key]);
// }

// const keys = Object.keys(dog);
// const values = Object.values(dog);
// const entries = Object.entries(dog);

// console.log(keys);
// console.log(values);
// console.log(entries);

// for (const key of Object.keys(dog)){
//     console.log(key);
// }

// for (const value of Object.values(dog)){
//     console.log(value);
// }

// for (const entrie of Object.entries(dog)){
//     console.log(entrie);
// }

// let a = {value: 10};
// let b = {...a};

// Object.assign(b, a);

// b.value = 20;

// console.log(a);
// console.log(b);

// let min = 1;
// let max = 10;

// const randomNum = Math.round(Math.random() * (max - min) + min);

// console.log(randomNum);

// const name = 'Joao';
// console.log(typeof name);

// const anotherName = new String('Joao');
// console.log(typeof anotherName);

// let sentence = "A new sentence.";

// const doesIncludeNew = sentence.includes('new');
// console.log(doesIncludeNew);

// console.log(sentence[3]);

// const startsWithA = sentence.startsWith('A');
// console.log(startsWithA);

// const endsWithA = sentence.endsWith('A');
// console.log(endsWithA);

// let updatedSentence = sentence.replace('new', 'short');
// console.log(updatedSentence);

// trimmedSentence = sentence.trim();
// console.log(trimmedSentence);

// const wordsInSentence = sentence.split(' ');
// console.log(wordsInSentence);

// let email = 'TesTEmail@gmail.com';
// let lowerCaseEmail = email.toLocaleLowerCase();

// console.log(lowerCaseEmail);

// let upperCaseEmail = email.toUpperCase();
// console.log(upperCaseEmail);

// let firstName = 'Joao';
// let lastName = 'Pedro';

// let fullName = firstName + ' ' + lastName;

// let fullName = `${firstName} ${lastName}`;

// console.log(fullName);

