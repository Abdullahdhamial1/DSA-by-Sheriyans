console.log(Math.round(10.5)); // Yeh 10.5 ko sabse qareebi integer (yani 11) mein round karega.


console.log(Math.ceil(10.1)); // Yeh hamesha number ko upar ki taraf round karega, chahe decimal .1 hi kyun na ho (yani 11).


console.log(Math.floor(10.8)); // Yeh hamesha number ko neechay ki taraf round karega, chahe decimal .8 hi kyun na ho (yani 10).


console.log(Math.trunc(15.98)); // Yeh decimal ke baad wala poora hissa bilkul cut kar deta hai bina kisi round ke (yani 15).


console.log(Math.pow(2, 5)); // Yeh 2 ki power 5 (2^5) calculate kar ke 32 dega.


console.log(Math.sqrt(25)); // Yeh 25 ka square root nikal kar 5 dega.


console.log(Math.abs(15)); // Yeh number ki absolute (positive) value lauta kar dega (agar yeh -15 hota toh bhi 15 aata).


console.log(Math.max(56, 75, 43, 96)); // Yeh in sabhi numbers mein sabse bada (maximum) number yani 96 find karega.


console.log(Math.min(56, 75, 43, 96)); // Yeh in sabhi numbers mein sabse chhota (minimum) number yani 43 find karega.


console.log(Math.trunc(Math.random() * 1000)); // Yeh 0 se 999 ke darmiyan mein koi bhi ek random integer generate karega.


let a = 89.06875; // Yeh ek variable 'a' declare karke usme 89.06875 value store kar raha hai.
console.log(a.toFixed(2)); // Yeh number ko string mein convert karke sirf 2 decimal points tak show karega (yani "89.07").