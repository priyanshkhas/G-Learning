const arr =[3 ,6,7,2,65,59,90, "Rohit", true];
// //push

// arr.push(30);
// arr.push(50);
// arr.pop();
// console.log(arr);

// // add element at start

// arr.unshift(10);
// arr.unshift(30)
// console.log(arr);

// // shift , delete element from start
// arr.shift();
// console.log(arr);


// //delete operation

// //delete arr[0];
// console.log(arr);
// console.log(arr.indexOf(0));
// console.log(arr.lastIndexOf(65))
// console.log(arr.includes(0));


// //slice
// console.log(arr);
// console.log(arr.slice(2,5));
// console.log(arr);

//splice

// splice(starting_index , total_element_delete ,add value)
console.log(arr);
console.log(arr.splice(2,5));
console.log(arr);
arr.splice(2,5,"Money ", "Honey" ,90);
console.log(arr);
console.log(arr.toString());
console.log(arr.join(" * "));

