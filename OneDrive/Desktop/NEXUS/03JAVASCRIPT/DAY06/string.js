// string in js

let str1 = " Helllo Coder Army";
let str2 = " Mein toh mast hu";
let str3 =" Aur bhaiya kua haal chla";

let price =80;
console.log(`price of the toamto is ${price}`);
//console.log(str1 ,str2 , str3);

// string concatenation
let s =str1+str2;
console.log(s);
console.log(s.length);
console.log('"Helllo Coder Army"');
console.log(" 'Helllo Coder Army'");
console.log("Hello Priyansh khasdev . \n Kaisa hai bhai kya hhaal chal")
 //  escape charecter \
console.log("Hello Priyansh khasdev . \\n Kaisa hai bhai kya hhaal chal")

let special  = "Rohit ";
console.log(special[3]);
//to lower case
console.log(special.toLowerCase());
console.log(special.toUpperCase());

let hero = "Hello Coder Army Coder";
console.log(hero.indexOf("Coder"));
console.log(hero.lastIndexOf("Coder"));
console.log(hero.indexOf("coder"));
console.log(hero.includes("Coder"));

          //-7-6-5-4-3-2-1
let newstring ="HeloDon"
              //0123456
console.log(newstring.slice(1,3));
// slice can  take negative index also
console.log(newstring.substring(0,3));
console.log(newstring.slice(-6,5));

let ss ="Hello  ji kaise ";
console.log(ss.replace("ji" ,"Money"));

let sr="Monety!honey!sunny!funny";
console.log(sr.split("!"));

let str12 ="   hello ji "
console.log(str12);
console.log(str12.trim());
console.log(str12.length);
console.log(str12.trim().length);

// New way to create str
let lasteststring = new String ("Hello Coder Army");
console.log(lasteststring)