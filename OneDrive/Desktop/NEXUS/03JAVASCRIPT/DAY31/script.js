//   function async
//     await  


const p1 = new Promise((resolve ,reject)=>{

    setTimeout(()=>{
        resolve("Hello Everyone 1st await");
    },5000)
})

const p2 = new Promise((resolve ,reject)=>{

    setTimeout(()=>{
        resolve("Hello Everyone 2nd await");
    },10000)
})
//console.log(p1);
//p1.then((response)=>console.log(response));

async function greet() {
    const data1 = await p1;
    console.log(data1);

    const data2 = await p2;
    console.log(data2);

}

greet();