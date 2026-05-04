// Question 1 :  Calculate the area and perimeter of rectangle

let width = 20;
let length = 20;


let area = length * width;
let perimeter = 2*(length + width)

console.log(area +"  "+ perimeter);


// Question 2 : Generate OTP


console.log(Math.trunc(Math.random() * 10000));


// Question 3 : Calculate area of triangle by heron's formula

let a = 7;
let b = 5;
let c = 4;

let s = (a + b + c) / 2

let A = Number(Math.sqrt(s * (s - a ) * (s - b) * (s - c)).toFixed(2));

console.log(A);


// Question 4 : Circumference of circle 

let r = 10; // r is radius

let circumference = (2 * Math.PI * r);

console.log(circumference.toFixed(2));


