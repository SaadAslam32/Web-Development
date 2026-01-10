//Write a function chunkArray(arr, size) that splits an array into chunks of the given size.

function chunkArray(arr,size)
{
    let start=0;
    let sp=size;
    let newArr=[];
    while(sp<=arr.length)
    {
        let x=arr.slice(start,sp);
        newArr.push(x);
        start+=size;
        sp+=size;
    }
    return newArr;
}

let arr1=[1,2,3,4,5,6];
let arr2=chunkArray(arr1,2);

console.log(arr2);