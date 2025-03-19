  

//   function greet(){
//     console.log("Hello bachho");
//   }

//   greet();
//   greet();
//   greet();


//   //parameter
   
//   function sum (num1 ,num2 ){
//     console.log( num1+num2 );
//   }

//   sum(4,5);
//   sum(2,9);

//   //multiplication

//   function multiply( num1 ,num2)
//   {
//     return num1*num2;
//   }

//   console.log(multiply(3,7));

//   const fun1 = function(){
//     console.log("Hello Coder Army");
//     return "Money  "
//   }

//   console.log(fun1());

//   // Arrow fuxn

//   const fun = () =>{
//     console.log("Hello Coder");
//   }

//   fun();


//   // arrow function
//   const sumi =(number1 ,number2) =>  number1+number2;
  

//   console.log(sumi(3,4));

//   const cube= (number) => number *number*number;

//   console.log(cube(8));


//   // rest operator or spread operator (...)
//   // when u  will use it in array it is treated as spread operator
//   // when u will use it funnction it is treated as rest operator
//   const sumu = function(...number){
//     console.log(number);
//   }

//   sumu (2 ,3 ,3 ,7,8);
//   sumu (4);

  let obj = {
    name : "  rohit",
    age : 30,
    amount : 420
  }

  function fun(obj)
  {
    console.log(obj.name ,obj.amount);
  }
  fun(obj)

  // destructure

  function fun ({name ,amount})
  {
     console.log(name ,amount);
  }
  fun(obj)