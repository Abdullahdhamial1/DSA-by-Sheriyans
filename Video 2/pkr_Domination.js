let amount = 5998;

if (amount >= 5000) {
    console.log(`5000 Notes ${Math.floor(amount/5000)}`);
    amount = amount % 5000;
}
if (amount >= 1000) {
    console.log(`1000 Notes ${Math.floor(amount/1000)}`);
    amount = amount % 1000;
}
if (amount >= 500) {
    console.log(`500 Notes ${Math.floor(amount/500)}`);
    amount = amount % 500;
}
if (amount >= 100) {
    console.log(`100 Notes ${Math.floor(amount/100)}`);
    amount = amount % 100;
}
if (amount >= 50) {
    console.log(`50 Notes ${Math.floor(amount/50)}`);
    amount = amount % 50;
}
if (amount >= 20) {
    console.log(`20 Notes ${Math.floor(amount/20)}`);
    amount = amount % 20;
}
if (amount >= 10) {
    console.log(`10 Notes ${Math.floor(amount/10)}`);
    amount = amount % 10;
}

console.log(`Uncounted amount is : ${amount}`);
