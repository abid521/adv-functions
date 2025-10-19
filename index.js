// let arr = [2, 7, 4, 5, 6, 1, 9];

// console.log(Array.isArray(arr));

// console.log(arr.length);

// console.log(arr.push(101));

// console.log(arr.pop());

// console.log(arr.shift());

// console.log(arr.unshift(1));

// console.log(arr.splice(1,6 ));



// console.log(arr.toString());

// console.log(arr);

// console.log(arr.sort());


// let arrClone = arr.valueOf();

// console.log(arrClone);

// let [a, b, c, d, e, f, g,] = arr;

// console.log(a + " " + b + " " + c + " " + d + " " + e + " " + f + " " + g + " ");


// let i = 1;

// while (i <= 10) {
//   console.log(i);
//   i++;
// };

// let i = 1;

// do {
//   console.log(i);
//   i++;
// } while (false);



// for (let i = 1; i <= 10; i++) {
//   console.log(i, "AABID AHMAD WANI");

// };

// let arr = [1, 2, 3, 4, 5, 6, 7, 8];

// for (let i = 0; i < arr.length; i++) {
//   console.log(arr[i]);

// };


// let arr = [1, 2, 3, 4, 5, 6, 7, 8];

// sum = 0;

// for (let i = 0; i < arr.length; i++) {
//   sum += arr[i];
// };

// console.log(`the sum of these arrays are ${sum}`);


// let arr = [1, 2, 3, 4, 5, 7, 8];

// let squares = [];

// for (let i = 0; i < arr.length; i++) {
//   squares[i] = arr[i] * arr[i];
// };

// console.log(squares);


// for (let i = 0; i < 50; i++) {
//   console.log(i);

//   if (i === 5) {
//     break;
//   }

// };

// let arr = [1, 2, 3, 4, 5, 6];

// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] === 6) {
//     console.log(`num found at ${i}
//     `)
//     break;
//   }
// };

// for (let i = 1; i < 30; i++) {
//   if (i % 2 === 0) {
//     continue
//   }
//   console.log(i);

// };

// let sum = function (num) {
//   return num * num;
// };

// console.log(sum(9));

// let sum = ((num1, num2) => {
//   return num1 + num2;
// });

// console.log(sum(5, 6));

// let multiply = ((num) => {
//   return num * num;
// });

// console.log(multiply(9));

// let square = num => num * num;

// console.log(square(6));


// let alarm = (() => {

//   console.log('good morning');

// });

// let timerid = setTimeout(alarm, 10000);

// clearTimeout(timerid);


// let alarm = (() => {

//   console.log('good morning');

// });

// let stopId = setInterval(alarm, 5000);

// clearInterval(stopId);

// let button = document.querySelector('.btn');

// let mybehave1 = Event => {
//   console.log('hello');

// };

// button.addEventListener("click", mybehave1);

// let mybeh = Event => {
//   console.log(new Date());

// };

// button.addEventListener('click', mybeh);

// button.removeEventListener('click', mybehave1);

// let foods = ['bread', 'rice', 'meat', 'pizza'];

// foods.forEach((food) => {
//   console.log(food);

// });

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// arr.forEach((printArr) => {
//   console.log(printArr);

// }
// );

// console.log('checking even nums in array');

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// arr.filter((num, i) => {
//   if (num % 2 === 0) {
//     console.log(`the even nums are ${arr[i]}`)
//   }
// });

// console.log('checking Odd nums in array');

// arr.filter((num, i) => {
//   if (num % 2 === 1) {
//     console.log(`the odd nums are ${arr[i]}`)
//   }
// });

// let arr = [9, 8, 7, 88, 45, 46];

// let squares = arr.map((num) => {
//   return num * num;
// }
// );

// console.log(squares);
