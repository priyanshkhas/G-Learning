const form =  document.querySelector('form');

// form.addEventListener('submit' ,(event)=>{
//     console.log("form Submited");


// const first=document.getElementById("first");
// console.log(first.value);

// const second=document.getElementById("second");
// console.log(second.value);

// const third = document.getElementById("third");
// console.log(third.value);

// const result=document.getElementById('result');
// result.innerText=`${first.value} ${second.value}  is a good boy`;

// document.body.append(result);

// })

const data =  new FormData(form)

for(let key of data.entries(    ))
    console.log(key);