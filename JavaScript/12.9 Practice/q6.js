//Convert a string "20" into a number without using Number() or parseInt().

let str="20";
let result=0;
for(let i=0;i<str.length;i++)
{
    let n1=str[i]-'0';
    result*=10;
    result+=n1;
}
console.log(result);