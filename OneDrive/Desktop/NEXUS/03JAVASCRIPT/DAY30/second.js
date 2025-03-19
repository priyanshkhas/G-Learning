
fetch(`http://api.weatherapi.com/v1/current.json?key=bc5d66bd1de24296ad7120216251403&q=Nagpur&aqi=yes`)
.then(response=>response.json())
.then(data=>console.log(data.current.is_day))
.catch((error)=>console.log(error));