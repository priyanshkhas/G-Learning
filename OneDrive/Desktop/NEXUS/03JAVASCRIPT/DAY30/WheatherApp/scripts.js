

document.querySelector('button').addEventListener('click' ,()=> {

    const place = document.getElementById('cityInput').value ;
    
    function updateTemp(data){
        const element =document.getElementById('weatherResult');
        element.innerHTML=`Today's Temperature : ${data.current.temp_f}`;
    }

    const prom= fetch('http://api.weatherapi.com/v1/current.json?key=bc5d66bd1de24296ad7120216251403&q=`${place}`&aqi=yes');

    prom
    .then(response=>response.json())
    .then(data=>updateTemp(data));
})