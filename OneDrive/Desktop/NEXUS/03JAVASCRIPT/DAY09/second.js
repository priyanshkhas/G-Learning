//Date calculation

const date1 = new Date();
const date2 = new Date("2028-07-14T00:00:00");

// console.log(date2-date1);
// //diff bw date is in millisec

//count down timer for olympics
// Day , hour , minute , second


const date = date2 -date1;
const days = Math.floor(date/(1000*60*60*24));
const hour = Math.floor((date/(1000*60*60))%24)
const minute=Math.floor((date/(1000*60))%60)
const sec= Math.floor((date/(1000))%60)
console.log(days);
console.log(hour);
console.log(minute);

console.log(`Olympcs timer Days : ${days} Hour : ${hour} Minutes : ${minute} Seconds : ${sec}`);