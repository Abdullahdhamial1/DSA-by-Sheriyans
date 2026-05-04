let a = 10;
let b = 20;
let c;


//  Method no 1

c = a;  // c = 10; and a = 10
a = b; // a = 20; and b = 20
b = c; // b = 10 and c = 10

console.log(a);
console.log(b);


//  Method no 2

let d = 30;
let e = 40

d = d + e; // d = 30
e = d - e; // e = 10
d = d - e; // d = 20

console.log(d);
console.log(e);



//  Method no 3 

let a1 = 20;
let b1 = 30;
[a1, b1] = [b1, a1]

console.log(a1, b1);

