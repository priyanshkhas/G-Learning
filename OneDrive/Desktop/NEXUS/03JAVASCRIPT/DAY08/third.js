// concat

// let arr1 = [2 ,34 , 66 ,5];
// let arr2 = [5 ,7  ,99 ,23];
// let arr4 = [5 ,7  ,99 ,23];
// let arr5 = [2 ,34 , 66 ,5];
// let arr3 =arr1.concat(arr2,arr4,arr5);
// console.log(arr3);

// arr1.push(arr2);
// console.log(arr1);
// console.log(arr1[4][0]);
// console.log(arr1[4][1]);


//2d  array

let arr = [1 ,2,3,4,56,6,7,7,8];
let arr2d =[[1,2,3], [4,5,6],[7,8,9]];
console.log(arr);
console.log(arr2d);
console.log(arr2d[0]);
console.log(arr2d[0][0]);

let newarr = arr2d.flat(Infinity);
console.log(newarr);


let abc =[2,455,666,76,555];
console.log(Array.isArray(abc));