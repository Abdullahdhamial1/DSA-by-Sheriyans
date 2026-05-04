let ans = Number(prompt("Enter your age : ?"));

if (isNaN(ans)) {
    console.log("Wrong input age must be in numbers");
} else if (ans >= 18) {
    console.log("You can vote.");
} else {
    console.log("You can't vote.");   
}