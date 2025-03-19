
const obj1={
    a:2,
    b:4
}

const obj3 = obj1;
//swallow copy 
console.log(obj1 , obj3);
obj3.a=6;
console.log(obj1 , obj3);

//Deep Copy

const obj4 = structuredClone(obj1);
obj4.a=7;
console.log(obj1 , obj4);


//nestted object
const user ={
  
    name:"ram",
    city:"dehli",
    cost:{
        picode :35545,
        villege:"yenus"
    
    }

}

console.log(user);
console.log(user.cost.picode);


//Destructuring of objects

const obj ={
    name:"Rohit",
    age :9,
    balance:2333,
    money:322
}

const{name:full_name ,  balance:amount , age: umar} = obj;
console.log(full_name, amount ,umar);
console.log(Object.entries(obj));