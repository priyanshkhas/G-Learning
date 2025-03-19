

// const person = new Object();

// //propertty add

// person.name =' Rohit';
// person.age ='23';

// console.log(person.name);
// console.log(person.age);


// // propeerty delete

// delete person.age;
// console.log(person.age);


// //modify or update


// person.name ="Mohit";
// console.log(person.name);


// //third class method

// class People {
//     constructor(nam, ag , gend){
//        this.name =nam;
//        this.age = ag;
//        this.gender =gend;
//     }
// }


// let per1 = new People("Rohity " ,20 , "Male");
// let per2 = new People("frnfe" ,67 ,"Felas");
// console.log(per2);
// console.log(per1);

let obj = {
    name : "rohiy",
    age : 56  ,
    acc_bal :445436,
    gender :"Male" 
};


const arr = Object.keys(obj);
console.log(arr);

const arr2 = Object.entries(obj);
console.log(arr2);

// assign use case
let obj1 ={a:1 ,b:2};
let obj2 ={c:3 ,d:4};
let obj5 ={e:666 ,f:33};

const obj3 =Object.assign( {} ,obj1 ,obj2);
console.log(obj3 ,obj1 ,obj2);

obj3.a=10;
console.log(obj3 ,obj1 ,obj2);

//console.log(obj1.a);

const obj6 ={...obj1,...obj2,...obj5 };
console.log(obj6);