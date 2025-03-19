

// // // for of loop aaray k liye besrt hai lekin iskon objec tk upper nhi lga te hai
// // // reason object iteratable nhi hota hai

// // // object k liye for in loop best hai  
// // // arr aur string k liye for of loop best hai
// // const arr  =[12,33,54,556,67,899];

// // for(let value of arr)
// // {
// //     console.log(value);
// // }

// // let str = "Rohit is a good boy";

// // for(let value of str)
// // {
// //     console.log(value);
// // }

// // // for each loop

// // let arr1 = [2,4,5,7,8,9];
// // arr1.forEach(function(num){
// //   console.log(num);
// // }
// // )

// // arr1.forEach((num)=>console.log(num));

// // arr1.forEach((num,index, a)=>
// // {
// //     arr[index] =num+2;
// // }
// // )


// // // call back function

// // function name(fun)
// // {
// //     console.log ("Hello I am Man ");
// // }

// // function greet()
// // {
// //     console.log("I am call back function");
// // }
// // name(greet());
// // greet();

// // //filter
// // let arr2 = [2,4,5,7,8,9];
// // const result =arr2.filter((num)=>{  return num%2==0  ;}
// // )

// // console.log(result);

// const students = [
//     {name: "Rohan " , age :23 ,marks :64},
//     {name: "Mohan " , age :24 ,marks :87},
//     {name: "Darshan " , age :22 ,marks :85},
//     {name: "divy" ,age :34 ,marks :76},
// ]

// const result2 = students.filter((obj)=>{
//     return obj.marks>80;
// })
// console.log(result2);

// const result3 =students.filter(({marks}) => marks>80 )
// console.log(result3);

//map 
const arr =[1,2,3,4,5,6]

// const result =arr.map((num)=>{
//     return num*num
// })

const result  = arr.filter((num)=> num%2 ==0).map((num)=>num*num).map((num)=>num/2);

console.log(result);