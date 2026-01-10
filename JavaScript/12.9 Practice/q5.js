//Write a function that flattens a nested array (e.g., [1, [2, [3, 4]]] → [1, 2, 3, 4]).

// function flatten(arr) {
//     let result = [];

//     for (let i = 0; i < arr.length; i++) {
//         if (Array.isArray(arr[i])) {
//             result = result.concat(flatten(arr[i]));  // recursive call
//         } else {
//             result.push(arr[i]);
//         }
//     }

//     return result;
// }


let arr1=[1, [2, [3, 4]]];

let arr2=arr1.flat(Infinity);
console.log(arr2);
