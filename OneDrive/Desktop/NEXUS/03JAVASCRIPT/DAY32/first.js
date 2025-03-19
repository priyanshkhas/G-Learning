
const restaurant = [];
const images= ["first" , "second" ,"third" , "fourth","fifth","sixth","seventh","eighth","nine" ,"ten"]
const rest_name = [
    "The Gourmet Kitchen",
    "Spice Symphony",
    "Ocean's Delight",
    "Fire & Smoke Grill",
    "Urban Bites",
    "Golden Dragon",
    "Fusion Feast",
    "The Rustic Table",
    "Saffron Lounge",
    "Blue Lagoon Cafe",
    "The Hungry Bear",
    "Taste of Italy",
    "The Secret Garden",
    "BBQ Nation",
    "Tandoori Flames",
    "The Sushi Spot",
    "La Casa Mexicana",
    "Crispy Bites",
    "Royal Curry House",
    "The Cheesecake Haven"
];
const foodTypes = [
    "Italian",
    "Chinese",
    "Indian",
    "Mexican",
    "Japanese",
    "Mediterranean",
    "Thai",
    "American",
    "French",
    "Korean"
];
const delhiLocations = [
    "Connaught Place",
    "Chandni Chowk",
    "Hauz Khas",
    "Karol Bagh",
    "Saket",
    "Lajpat Nagar",
    "Rajouri Garden",
    "South Extension",
    "Paharganj",
    "Dwarka"
];

console.log(delhiLocations);







for(let i =0 ; i<100 ; i++)
{
    const obj={};
  obj["image"]= images [Math.floor(Math.random()*10)];
  obj["name"] =rest_name[Math.floor(Math.random()*20)];
  obj['rating']=Math.floor(Math.random()*5+1);
  obj["food_type"] = foodTypes[Math.floor(Math.random()*10)];
  obj["Price_for_two"]=Math.floor(Math.random()*2401 +100);
  obj["location"]= delhiLocations[Math.floor(Math.random()*10)];
  obj["Distance_from_Customer_house"]= (Math.random()*10+1).toFixed(1);
  obj["offers"] =Math.floor(Math.random()*30);
  obj["alchohol"]= Math.random() >0.7;  
  obj["Restaurant_open_time"] = Math.floor(Math.random()*24);
  obj["Restaurant_close_time"]=  (obj["Restaurant_open_time"]+12)%24;


  restaurant.push(obj);

}


console.log(restaurant);
  

// Array convert into  JSON  
const fs = require('fs');
const ArrayData = JSON.stringify(restaurant,null,2);

//write JSON string to a file
fs.writeFileSync("restaurant.json" , ArrayData ,"utf-8");

console.log("JSON File created successfully");


