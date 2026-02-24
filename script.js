// 🔹 1
let arr1 = [1, 2, 3, 4, 5];
for (let i = 0; i < arr1.length; i++) {
    console.log(arr1[i]);
}


// 🔹 2
let fruitsEmoji = ['🍎', '🍌', '🍇'];
for (let fruit of fruitsEmoji) {
    document.write(fruit + "<br>");
}


// 🔹 3
let names = ['ანა', 'ბექა', 'მარიამი'];
let i = 0;
while (i < names.length) {
    console.log(names[i]);
    i++;
}


// 🔹 4
let num = 1;
do {
    console.log(num);
    num++;
} while (num <= 10);


// 🔹 5
let numbers1 = [2, 4, 6, 8, 10];
for (let i = 0; i < numbers1.length; i++) {
    console.log(numbers1[i] * 2);
}


// 🔹 6
let numbers2 = [1, 2, 3, 4, 5, 6, 7, 8];
for (let n of numbers2) {
    if (n % 2 === 0) {
        console.log(n);
    }
}


// 🔹 7
let colors = ['🟢', '🔴', '🟢', '🔵'];
let container = document.getElementById("colors");

for (let color of colors) {
    let div = document.createElement("div");
    div.textContent = color;

    if (color === '🟢') div.style.backgroundColor = "green";
    if (color === '🔴') div.style.backgroundColor = "red";
    if (color === '🔵') div.style.backgroundColor = "blue";

    div.style.padding = "10px";
    div.style.margin = "5px";
    container.appendChild(div);
}


// 🔹 8
let numbers3 = [5, 10, 15, 20];
let sum = 0;
for (let n of numbers3) {
    sum += n;
}
console.log("ჯამი:", sum);


// 🔹 9
let letters = ['a', 'b', 'c', 'd', 'e'];
for (let i = letters.length - 1; i >= 0; i--) {
    console.log(letters[i]);
}


// 🔹 10
let newArr = [];
for (let i = 1; i <= 5; i++) {
    newArr.push(i);
}
console.log(newArr);


// 🔹 11
function average(arr) {
    let sum = 0;
    for (let n of arr) {
        sum += n;
    }
    return sum / arr.length;
}
console.log("საშუალო:", average([10, 20, 30]));


// 🔹 12
let fruits = [['ვაშლი', 'მსხალი'], ['ბანანი', 'ანანასი']];
for (let i = 0; i < fruits.length; i++) {
    for (let j = 0; j < fruits[i].length; j++) {
        console.log(fruits[i][j]);
    }
}


// 🔹 13
let numbers = [
  [1, 2, 3],
  [4, 5],
  [6, 7, 8, 9]
];

for (let i = 0; i < numbers.length; i++) {
    let sum = 0;
    for (let j = 0; j < numbers[i].length; j++) {
        sum += numbers[i][j];
    }
    console.log("შიდა მასივის ჯამი:", sum);
}


// 🔹 14
function sum2D(arr) {
    let total = 0;
    for (let row of arr) {
        for (let num of row) {
            total += num;
        }
    }
    return total;
}
console.log("საერთო ჯამი:", sum2D(numbers));


// 🔹 15
function maxNumber(arr) {
    let max = arr[0];
    for (let n of arr) {
        if (n > max) max = n;
    }
    return max;
}
console.log("მაქსიმუმი:", maxNumber([3, 7, 2, 9, 5]));


// 🔹 16
function doubleArray(arr) {
    let newArr = [];
    for (let n of arr) {
        newArr.push(n * 2);
    }
    return newArr;
}
console.log(doubleArray([1, 2, 3]));


// 🔹 17
let students = [
    [80, 90, 100],
    [70, 85, 95],
    [60, 75, 88]
];

for (let i = 0; i < students.length; i++) {
    let sum = 0;
    for (let j = 0; j < students[i].length; j++) {
        sum += students[i][j];
    }
    console.log("სტუდენტის საშუალო:", sum / students[i].length);
}


// 🔹 18
let words = ['apple', 'dog', 'banana', 'cat', 'grape'];
for (let word of words) {
    if (word.length > 4) {
        console.log(word);
    }
}


// 🔹 19
function evenFrom2D(arr) {
    let result = [];
    for (let row of arr) {
        for (let num of row) {
            if (num % 2 === 0) {
                result.push(num);
            }
        }
    }
    return result;
}
console.log(evenFrom2D(numbers));


// 🔹 20
function onlyStrings(arr) {
    let result = [];
    for (let item of arr) {
        if (typeof item === "string") {
            result.push(item);
        }
    }
    return result;
}
console.log(onlyStrings([1, "hello", true, "world", 5]));