//   + , - ,  * , / ,  %


console.log(Math.floor(7/2));  // Always use Math.floor() in js for whole number instead of decimal


console.log(7%2); // (Answer is 1) % It will always give us remainder


let a = 6345;
console.log(a % 10); // (Answer is 5) =>  jab bi hum kisi number ko 10 ka sath divide kary ya mode nikalen to uski last digit ay gi aur agr hum wohi same number return karna chayn to aik aik 0 increase karo
console.log(a % 100); // (Answer is 45)
console.log(a % 1000); // (Answer is 345)
console.log(a % 10000); // (Answer is 6345)
  


// Agr hum kisi bi number ka last digit ko remove karna chayn to / divide use karty hain

let b = 345;

console.log(Math.floor(b / 10)); // (Answer is 34) Agr hum ziada digit hatana chaty hain to 0 increase karo 10 ka sath 
console.log(Math.floor(b / 100)); // (Answer is 3) 
console.log(Math.floor(b / 1000)); // (Answer is 0)

