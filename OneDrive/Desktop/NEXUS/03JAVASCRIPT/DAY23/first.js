
// const red = document.getElementById('red');
// const blue=document.getElementById('blue');
// const orange=document.getElementById('orange');
// const green=document.getElementById('green');
// const purple=document.getElementById('purple');


// red.addEventListener('click' , ()=>{
//    body.style.backgroundColor='firebrick';
// })

// blue.addEventListener('click' , ()=>{
//     body.style.backgroundColor='blue';
//  })

//  orange.addEventListener('click' , ()=>{
//     body.style.backgroundColor='yellow';
//  })
 
const buttons =document.querySelectorAll('button');
const body=document.body;
//console.log(button); 
buttons.forEach((button)=> {
    //console.log(button);
    button.addEventListener('click',()=>{
      body.style.backgroundColor= button.id;
     })
    
});