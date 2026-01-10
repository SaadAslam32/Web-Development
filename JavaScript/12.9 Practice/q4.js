//Implement your own filter() function without using Array.prototype.filter.

function filteration(arr,a)
{
    let arr1=[];
    for (const element of arr) 
    {
        if(element>a)
            arr1.push(element);
    }
    return arr1;
}

let arr=[1,2,3,4,5,6];

const arr1=filteration(arr,3);
console.log(arr1);