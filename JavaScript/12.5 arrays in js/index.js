let arr=[1,2,3,4,5,6,7];


//first iterate the array
/*for (const e of arr) {
    console.log(e);
}*/
                /***********FUCTIONS IN ARRAYS****** */
//tostring
        //convert array to string

/*arr.toString();
console.log(arr);*/


//join 
    //join elements by separator

/*arr.join("-");
console.log(arr);*/

//delete

// delete arr[1];
// console.log(arr);

//concat
// let arr1=arr.concat([5,6,7,8]);
// console.log(arr1);

//splice
// let arr1=arr.splice(1,3,44,55);
// console.log(arr);

/**************Looping */
// arr.forEach((v,i,array)=> //cannot return anyvalue
// {
//     console.log(i,v);
// })

//map
// let arr2=arr.map((v,i,arr)=>{return v*2});
// console.log(arr2);

//fileter
// let arr2=arr.filter(e=>
// {
//     return e>3?true:false;
// })
// console.log(arr2);

//another way
// function greater(num)
// {
//     return num>=3;
// }
// let arr2=arr.filter(greater);
// console.log(arr2);



// console.log(arr.at(2));

// let arr1=arr.concat([7,8,9,10]);
// console.log(arr1);


// let obj = arr.map((e, idx) => {
//     return { [idx]: e * 2 };
// });
// console.log(obj);


// function finder(val, arr) {
//     return arr.findIndex((e) => e === val);
// }

// let arr = [10, 20, 30, 40];
// let x = finder(20, arr);
// console.log(x); // Output: 1

// if(arr.includes(2))
//     console.log("yes it is\n");

// arr1=arr.slice(1,3)


// arr1=arr.splice(2,3,99,98,97);
//  console.log(arr);



let arr1=[1,2,3,4,5,6,7,[8,[9,10]]];

x=[].concat(...arr1)  //flattens till one point
console.log(x);
let a2=[11,12,13];

//in this way it will give us two arrays 2d but by separator gives me one 
// let x=[arr1,a2];
// console.log(x);

// let x=[...arr1,...a2];
// console.log(x);