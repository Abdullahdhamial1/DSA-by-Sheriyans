let amount = 8000;

// This is worst case 

// if (amount > 0 && amount <= 1000) {
//     console.log(`You got 0% discount.`);
// } else if (amount > 1000 && amount <= 5000) {
//     console.log(`You got  ${(10 * amount) / 100} rupees discount.  Your Final amount is ${amount - (10 * amount) / 100 }`);
// } else if (amount > 5000 && amount <= 10000) {
//     console.log(`You got ${(25 * amount) / 100} rupees discount. Your Final amount is ${amount - (25 * amount) / 100 }`);
// }


// This is Best case

let dis = 0

if (amount > 0 && amount <= 1000) {
    dis = 0;
} else if (amount > 1000 && amount <= 5000) {
    dis = 10;
} else if (amount > 5000 && amount <= 10000) {
    dis = 25;
} else if (amount > 10000) {
    dis = 35;
}


console.log(`You got ${(dis * amount) / 100} rupees discount. Your Final amount is ${amount - (dis * amount) / 100 }`);