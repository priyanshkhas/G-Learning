
 // <li>TS</li>

 // Created an element
/*
 
 const element =document.createElement('li');
 element.innerHTML="TS";

 const parent= document.getElementById("root");
 parent.appendChild(element);
 

 function attach(content){
    const element =document.createElement('li');
    element.innerHTML=content;

    const element1 =document.createElement('li');
    element1.innerHTML=content+"V2.0";
   
    const parent= document.getElementById("root");
    //parent.appendChild(element);  // isme ek hi ko attach kara sakte ho
    parent.append(element,element1,"HEllo coder aremy") // isme multiple words ko attach kara sakte hai
};

attach("TSSS");
attach("Node");
attach("React");  


//****TEXT NODE**************/
// const element11=document.createTextNode("Aur Mere Bhai KAha par hai tu");
// const parent1 =document.getElementById("root");
// parent1.append(element11);



//***Atribute node *****/

// const element22 = document.createAttribute("id");
// element22.value="first";

// const curr_list= document.querySelector('li');
// curr_list.setAttributeNode(element22);    


// access to parent access
//const parent11 =document.getElementById("root");
//parent11.children[1].setAttributeNode(element);

//access attribute
// const element = document.getElementById("root");
// console.log(element.getAttribute("class"));
// element.setAttribute("custom","20");
// element.setAttribute("romia","russ");
// element.removeAttribute("romia");




// //****Add nodes to DOM */

// const parent= document.getElementById("root");
// parent.innerHTML +="<li>TS<li>";
// const element=document.createElement('li');
// element.innerHTML="TS";
// //parent.prepend(element);  // sabse pahle aattach ho gya

// const child2= parent.children[1];
// //parent.insertBefore(element,child2);

// parent.replaceChild(element ,child2)

const element1=document.createElement("div");
element1.innerHTML="heloo Coder Army";

//parent.insertAdjacentElement("beforebegin",element1);
parent.insertAdjacentElement("beforebegin",element1);