// const num1=new Number(300);

// console.log(num1);

// console.log(num1.toString()); //we cannot change the type of the constants 

// console.log(num1)


//
let n1 = new Number(200);
console.log(typeof n1); // "object"
console.log(n1 === 200); // false (object !== primitive)
console.log(n1.valueOf() === 200); // true


/*What it does
new Number(200) creates a wrapper object around the primitive value 200.

This is different from simply writing const n1 = 200;, which stores the primitive number directly*/

let n2=200;
console.log(typeof n2);

// n1=n1.toString();
// console.log(n1);
// console.log(n1==="200"); 

/*here we can change the type to string 
*/

console.log(n2.toFixed(2)) //no of digits after the decimals
console.log(n2.toPrecision(4)) //return string


//maths in js
const min = 10;
const max = 20;
let num1 = Math.floor(Math.random() * (max - min + 1)) + min;
console.log(num1);
