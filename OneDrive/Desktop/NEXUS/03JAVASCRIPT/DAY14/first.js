

// // let obj ={
// //     name: "rohan",
// //     age:56,
// //     city : "kotdwar",
// //     gender: "Male"
// // };


// // // // for in loop , i can iterate over keys in an object 
// // // for (let key in obj)
// // // {
// // //      console.log(key , obj[key]);
// // // }

// // // // Object.keys(obj)
// // // console.log (Object.keys(obj));

// // let obj2 = Object.create(obj);

// // obj2.money =3343;
// // obj2.id = "Roh";

// // console.log(obj2);
// // console.log(Object.keys(obj2));

// // for(let key in obj2)
// // {
// //     console.log(key);
// // }

// // let obj3={};
// // obj3.name ="Rohit";
// // //key value writable enumerable configurable 
// // console.log(obj3);
// // console.log(Object.getOwnPropertyDescriptor (obj3 ,'name'));
// // obj3.name ="Mohit"; // writable = false, value ko change nhin kar sakta hu



// let obj ={};

// Object.defineProperty(obj , 'name', 
//     {
//         value : "rohit",
//         writable : false,
//         enumerable:true,
//         configurable:true,
//     }
// )


// Object.defineProperty(obj ,  "name",
//     {
//         writable:true,
//     }
// );
// obj.name="ram";
// console.log(obj);

const customer= {
    name:'Rahul ',
    age : 25,
    acc_no :35656,
    balance: 3666766,
}

Object.defineProperty(customer, "name" , {
    enumerable:true,
})

for(let key in customer)
{
    console.log(key);
}

console.log("\n");
console.log( "\n");
console.log( "\n\n\n\n\n");
let customer2 = Object.create(customer);
customer2.city = "Haridwar";
customer2.place = "Dehhjl";

for(let key in customer2)
    {
        console.log(key);
    }

// for in loop : isko array ke sath nahi le te

// for  in loop key and value pair me value store karta hai

const arr =[10, 32 ,45 , 34];
arr.name ='Rohit';
for(let key in arr)
    console.log(key , arr[key]);

for (let i=0 ; i<arr.length;i++)
    console.log(arr[i]);