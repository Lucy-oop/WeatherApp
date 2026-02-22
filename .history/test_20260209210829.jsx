const apiKey = "47d01eab5558a84529d21ccd03652df9";
const apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkweather(city) {

    const response = await fetch(apiurl + city + `&appid=${apiKey}`);
    if (response.status == 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    } else {
        var data = await response.json();

        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp)+ "°c";
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

        if(data.weather[0].main == "Clouds"){
            weatherIcon.src = "./images/clouds.png";
        } else if (data.weather.main[1] == "Clear"){
            weatherIcon.src = "./images/clear.png";   
        } else if (data.weather[2].main == "Rain"){
            weatherIcon.src = "./images/rain.png";
        } else if (data.weather[3].main == "Drizzle"){
            weatherIcon.src = "./images/drizzle.png";
        } else if (data.weather[4].main == "Mist"){
            weatherIcon.src = "./images/mist.png";
        }
        document.querySelector(".weather").style.display = "block";
        document.querySelector(".error").style.display
 = "none";  }

}

searchBtn.addEventListener("click",()=> {
    const city = searchBox.value.trim();
    if(city !== "") {
        checkweather(city);
    }
});
searchBox.addEventListener("keyup",(event) => {
    if (event.key === "Enter"){
        const city = searchBox.value.trim();
        if (city !== "") {
            checkWeather(city);
        }
    }
});