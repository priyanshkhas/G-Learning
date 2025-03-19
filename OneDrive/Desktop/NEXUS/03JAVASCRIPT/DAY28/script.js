
// // // call back hell

// // // call back ffuunction

// // function fetchuser(callback){

// //     console.log("Fetching the user Detail.....");
// //     setTimeout(()=>{
// //         console.log("Data fetched succesfully");   
// //         //const name = "Rohit";

// //         const obj={
// //             name:"Priyansh",
// //             age:28,
// //             city:"Dehli",
// //         }
// //         //  data is fetched from backend
// //         callback(obj);
// //        // meet(name);

// //     } , 2000)
// // }

// function greet(obj){
//     console.log(` Hello ${obj.name}`);
// }

// function meet(obj) {
//     console.log (`Hello ${obj.name} I will meet you in Dehli`); 
// }

// function edit(obj){
//     console.log (`edit ${obj.name} by call back function`); 
// }
// function print(obj){
//     console.log(`the age of person is ${obj.age}`);
// }
// //fetchuser(greet);
// //fetchuser(meet);
// //fetchuser(edit);

// // user data fetch
// // 1:greet
// // 2:meet
// // 3:edit
// // 4:age

//  function fetchdata(callback){
//     console.log("Fetched info of user");

//     setTimeout(()=>{
//         console.log("User details fetched successfully");

//         const obj ={
//             name : "Rohit",
//             age : 28 ,
//             city: "Dehli",

//         }

//         callback(obj);
//     } , 2000)
//  }

//  fetchdata(print)



function placeOrder(callback){
    console.log("Talking with Domino's");

    setTimeout(()=>{
        console.log("Order placed Successfully ");
        callback();
    },2000)
}

 

function preparingOrder(callback){
    console.log("Pizza preparation started.......");

    setTimeout(()=>{
        console.log("Pizza preperation done ");
        callback();
    },5000)
}


function  pickupOrder(callback){
    console.log("Reaching restaurant for picking order");

    setTimeout(()=>{
        console.log("Picked the order by delivery boy ");
        callback();
    },3000)
}


function deliverOrder(){
    console.log("Delivery boy on the way");

    setTimeout(()=>{
        console.log("Oreder is deliverd now");
        
    },4000)
}

//placeOrder(preparingOrder);


// call back heell     
placeOrder(()=>{
    preparingOrder(()=>{
        pickupOrder(()=>{
            deliverOrder( );
        });
    });
});  


// single threaded: one task will be excuted at a time

console.log("10");

const timer =Date.now(); // older time    

while(Date.now()-timer <2000)
{
    // wait for 2 second

}
console.log("30");