const d1=new Date(); //store the current date and we can get only the readable date by this way
console.log(d1.toDateString());

console.log(d1.getDate()); //just get the day of the current month

//in js months start with 0

//defining our own date

let d2=new Date(2024, 0, 19);
console.log(d2.toDateString());