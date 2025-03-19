
let a=10;
let b=a;
b=30;
console.log(b);
console.log(a);


// primitive data type : Immmutable  - change nhi kar sakte
// Non Primitive data type : Mutable 

// object example

let obj1 ={
    id :20,
    name: "Rohit"
}

let  obj2 =obj1;
console.log(obj1);
console.log(obj2);
obj2.id=30
console.log(obj1);
console.log(obj2);

// prrimitive data type stack k andar store hote
// Non primitive data type heap k andar store hote
const num =10;
console.log(num);
//num=29
console.log(num);

//non primitive 

const obj3 ={
    id:10,
    name:"ram"
}
obj3.id = 11;
console.log(obj3);