

// //reduce
// let arr  =[1,2,4,5,6,7];

// //const result =arr.reduce(call_back function ,  initialization)

// // const result =arr.reduce((acc,curr)=>{
// //     console.log(acc,curr);
// //     acc =acc+ curr;
// //     return acc;
// // },0)

// // console.log(result);

// const result = arr.reduce((acc,curr)=>{
   
//     if(acc.hasOwnProperty(curr))
//         acc[curr]++;
//     else
//         acc[curr]=1;

//     return acc;
// },{} )

// console.log(result);


// set

const set =new Set ([12,23,44,55,57,65]);
console.log(set);

const set1 = new Set();

set1.add(4);
set1.add(5);
set1.add(6);
set1.add("rohit");

//delete 
//set1.delete(6);
console.log(set1.size);

//ig id

const user_id = new Set(["rohit_negi90","Mohit_negi90 ", "ememee33"]);
let new_user ="rohit_negi90";
console.log(user_id.has(new_user));

user_id.clear();
console.log(user_id);

// arr to set conversion
let arr=[10,20,30,40,50,30,30,40];
const set2 =new Set(arr);
console.log(set2);

//set to arr conversion

arr=[...set2];
console.log(arr);

//union of set

let set3 =new Set([34,45,67,89,12]);
let set4 =new Set([1,2,34,45,5,6]);

let set5 = new Set([...set3,...set4]);
console.log(set5);

//intersection

const result2 =new Set([...set3].filter((num)=>set4.has(num))); 
console.log(result2);


for(let value of set3)
    console.log(value);


