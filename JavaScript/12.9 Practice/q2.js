//Write a function that takes an array and returns a new array with only unique values.

function uniqueval(a)
{
    a=a.sort();
    let arr=[];
    arr.push(a[0]);
    for(let i=1;i<a.length;i++)
    {
        if(a[i]!=a[i-1])
        {
            arr.push(a[i]);
        }
    }
    return arr;
}

let a=[2,3,4,1,3,2,4,5,5,6,1,1,2]
let b=uniqueval(a);

console.log(b);