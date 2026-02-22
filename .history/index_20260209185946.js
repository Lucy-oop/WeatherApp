const apiKey = "47d01eab5558a84529d21ccd03652df9";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=bangkok";

async function checkWeather(){
    const response = await fetch(apiUrl + `&appid=${apiKey}`);
    var data = await response.json();
    console.log(data);

    document.querySelector(".city").innerHTML = data.name;
}
checkWeather();