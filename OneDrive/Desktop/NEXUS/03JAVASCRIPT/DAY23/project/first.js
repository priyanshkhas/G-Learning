const grandparent=document.getElementById('grandparent');
const parent =document.getElementById('parent');
const child =document.getElementById('child'); 

// event bubbling and event capturing

child.addEventListener('click',()=>{
    console.log("child clicked");
} ,false)

parent.addEventListener('click',()=>{
    console.log("parent clicked");
} ,false)

grandparent.addEventListener('click',()=>{
    console.log("grandparent clicked");
} ,false)

// true means bubbling operation will take place 
// false means capture operation will take palce