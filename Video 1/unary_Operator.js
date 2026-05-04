let a = 11 , b = 22;
let c = a + b + a++ + b++ + ++a + ++b;

// (++a) ya pehly add karta ha phir phir use aur (a++) ya pehly use karta ha phir add  

console.log("a = " + a);
console.log("b = " + b);
console.log("c = " + c);


let h = true;
h++;
console.log(h); // Trur js ma 1 hota ha aur h++ usy 2 bna da ga aur agr false ho to  false 0 hota ha h++ usy 1 bna da ga


// let k = 15++;
// console.log(k); 
// Ya error da ga because yahan ++ constant per lgaya gya ha constant per unary operator work nahi karta variables per karta ha 


// let g = 10;
// let i = ++(g++);
// console.log(i);   ya bi error da ga because pehly bracket solve hogi phir number reh jy ga jo ka constant ha  aur no ++ ka sath error da ga 






