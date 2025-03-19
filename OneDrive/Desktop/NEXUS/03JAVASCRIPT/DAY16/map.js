// map
// key value pair
// key should be unique

const map1 = new Map();
map1.set(3,90);
map1.set("rohit" ,45);
map1.set(20,"Mohan");
map1.set(20,"sohan");
console.log(map1);

map1.delete(3);
console.log(map1);
console.log(map1.has("rohit"));
console.log(map1.size);

//map1.clear();
console.log(map1);

const map2 = new Map([
    [4,"Sohan"],
    [6,"ram"],
    ["sita","lakhan"]
    [30,9]
]);

for(let [key,value] of map2)
console.log(key,value);


//object - keys: string or symbol

//map - keys - it can be anything