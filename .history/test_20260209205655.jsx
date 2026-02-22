const apiKey = "47d01eab5558a84529d21ccd03652df9";
const apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkweather(city){

    const response = await fetch("apiUrl + city + `appid=${apiKey}`");
    if(weatherIcon.status == 404){
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display ="none";
    } else if {
        const data = await response .json();

        document.querySelector(".")
    }

}