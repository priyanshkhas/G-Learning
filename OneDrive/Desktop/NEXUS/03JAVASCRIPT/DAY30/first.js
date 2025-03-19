// call back hell

// async task 
// weather 

//Defination - the promise object represent the eventual completion (or failure ) of an asynchronous operation and its resulting value
const Promisesobj= fetch(`http://api.weatherapi.com/v1/current.json?key=bc5d66bd1de24296ad7120216251403&q=London&aqi=yes`);

console.log(Promisesobj);                // pending
Promisesobj.then((response)=>{           // resolve
    //console.log(response);
    //sirf header part de rha hai 
    
    // body part nhi dega .json
    //console.log(response.json()); -- async task hai

    const pro2 = response.json();

    pro2.then((data)=>{
        console.log(data);
    })
}).catch((error)=>{                      // reject
    console.log(error);
});  

// there are three states of promises 
// 1.pending 
// 2.resolve 
// 3.reject  