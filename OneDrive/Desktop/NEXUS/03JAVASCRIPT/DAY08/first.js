
const arr =[3 ,6,7,2,4,0,97,65, "Rohit", true];
console.log(arr[4]);
console.log(arr[7]);
console.log(arr[8]);
console.log(arr.length);
console.log(arr.at(9));
console.log(arr.at(-1));
console.log(arr[-1]);

const newarr = arr;
console.log(newarr==arr);

const newarr1 = structuredClone(arr);
console.log(newarr1==arr);