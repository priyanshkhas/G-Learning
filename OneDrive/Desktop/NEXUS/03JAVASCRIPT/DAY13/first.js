
let age =45;

if(age>=18)
{
    console.log("eligible");
}
else
{
    console.log("Not eligible  ")
}


// Multiple condition switch statement

let num=0;

console.log(new Date().getDay());


switch(new Date().getDay())
{
case 0:
    console.log("Sunday");
    break;

case 1:
    console.log("Monday");
    break;

case 2:
    console.log("Tueday");
    break;

case 3:
    console.log("wedansday");
    break;

case 4:
    console.log("Thrusday");
    break;

case 5:
    console.log("Friday");
    break;


case 6:
    console.log("Satarday");
    break;

default  :
     console.log("Not a Valid Day     ");
     break;
}




/// loops

for(let i=0 ; i<6 ;i++)
{
    console.log("loop ko print akr")
}

const obj ={
    name :"wwef",
    age: 90,
    salary:4445
}

const key = Object.keys(obj);
console.log(key)

for(let i=0 ; i<key.length; i++)
{
    console.log(obj[key[i]]);
}
