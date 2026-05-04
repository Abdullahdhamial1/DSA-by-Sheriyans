// Var ka sath hum banany sa pehly usy use kar skty hain


console.log(a);
var a = 16;    // Answer is undefined  (undefined is a value not error)

// let ka sath hum bnany sa pehly use nahi kar skty

// console.log(b);    // Can't acces before initialization
// let b = 15  


//   Number vs Strings

let c = 10;
let d = "12";
let e = 20

console.log(c + d);  // Answer is 1012 because (number + string) is always string

console.log("sum of 10 and 20 is " + c + e);  // Yahan sub sa pehly string ha log ma string + number = string

//  isy hum bracket sa love kar skty hain 


// Type Coercion
console.log(d - c);  // "12" - 10 = 2 (javascript string ko number ma convert kar da ga this is called type coercion)

// Ya multiply and divide bi kary ga sirf addition nahi karta concatenatin karta ha 


//  Type Casting

let age = Number(prompt("Enter your age"));  // Yahan prompt function har kisi ko sting ma receive karta ha to usy Number() sa convert kary ga 
console.log(age);



