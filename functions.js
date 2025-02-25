// function sayHi(){
//     console.log('Hi');
// }

// let sayHi = function(){
//     console.log('Hi');
// }

// let greeting = function sayHi(){
//     console.log('Hi');
// }

// greeting();

// add(2, 2);

// function add(num1, num2){
//     console.log(num1 + num2);
// }

// let add = function(num1, num2){
//     console.log(num1 + num2);
// }

// function multiply(num1, num2){
//     console.log(arguments);
//     return num1 * num2;
// }

// function multiply(num1, num2){
//     let product = 1;
//     for (const num of arguments)
//         product *= num;
//     return product;
// }

// console.log(multiply(2, 2, 4));

// let course = {
//     name: 'JavaScript for Beginners',
//     duration: '3 hours'
// };

// let newCourse = {
//     ...course,
//     name: 'JavaScript Pro'
// };

// console.log(newCourse);

// function multiply(...args){
//     return args.reduce((accumulator, currentValue) => accumulator * currentValue, 1);
// }

// console.log(multiply(1,2,3,4,5));

// function multiply(multiplier, ...numbers){
//     return numbers.map(number => multiplier * number);
// }

// console.log(multiply(2, 6, 7, 8, 9));

// function writeCode(language = 'JavaScript'){
//     console.log(`Write code in ${language}`);
// }

// writeCode('JavaScript');
// writeCode('C#');
// writeCode();

// function codeDetails(language = 'JavaScript', tool = 'VS Code'){
//     console.log(`Writing code in ${language} using ${tool}`);
// }

// codeDetails();
// codeDetails('Python');
// codeDetails('C#', 'Visual Studio');

// function createUser(name, role = 'guest', status = 'active'){
//     console.log(`User: ${name}, Role: ${role}, Status: ${status}`);
// }

// createUser('Steven');
// createUser('Alice', 'admin', 'active');

// const course = {
//     name: 'JavaScript for Beginners',
//     duration: '3 hours',
//     get details() {
//         return `${this.name} is ${this.duration}`;
//     },
//     set details(value) {
//         if (typeof value !== 'string') {
//             throw new Error(`Value, ${value} is not a string`);
//         }
//         let parts = value.split(' is ');
//         this.name = parts[0];
//         this.duration = parts[1];
//     }
// };

// console.log(`${course.name} is ${course.duration}`);
// console.log(course.details());
// course.details = 'JavaScript Pro is 10 hours';

// try {
//     course.details = 42;
// } catch (e) {
//     console.log(`Caught an error: ${e.message}`);
// }

// function greet() {
//     const message = 'Hello World';
//     console.log(message);
// }

// greet();
// console.log(message);

// function display() {
//     for (var i = 0; i < 5; i++){ BAD
//     for (let i = 0; i < 5; i++){
//         console.log(i);
//     }
//     console.log(i);
// }

// const course = {
//     name: 'JavaScript for Beginners',
//     start() {
//         console.log(this.name)
//     }
// }

// course.start();

// function startVideo(){
//     console.log(this);
// }

// startVideo();

// const course = {
//     name: 'ES6 syntax',
//     start: () => {
//         console.log(this.name)
//     }
// }

// course.start();

// function introduce(language){
//     console.log(this.name + ' teaches ' + language);
// }

// const instructor = {name: 'Steven'};
// const introduction = introduce.bind(instructor);
// introduction('JavaScript');