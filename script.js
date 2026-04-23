var apiKey = "4ca347ee39a3730076dd63f660a6b5d6";
var apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

var searchBox = document.querySelector(".search input");
var searchBtn = document.querySelector(".search button");
var weatherIcon = document.querySelector(".weather-icon")

async function checkWeather(city) {
    var result = await fetch(apiUrl + city + `&appid=${apiKey}`);

    if(result.status == 404){
        document.querySelector(".error").style.display = "block";
         document.querySelector(".weather").style.display = "none";
    }else{
        var data = await result.json();

        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";


        if(data.weather[0].main == "Clouds"){
            weatherIcon.src = "images2/clouds.png"
        }
        else if(data.weather[0].main == "Clear"){
            weatherIcon.src = "images2/clear.png"
        }
        else if(data.weather[0].main == "Rain"){
            weatherIcon.src = "images2/rain.png"
        }
        else if(data.weather[0].main == "Dizzle"){
            weatherIcon.src = "images2/dizzle.png"
        }
        else if(data.weather[0].main == "Mist"){
            weatherIcon.src = "images2/mist.png"
        }
        else if(data.weather[0].main == "Snow"){
            weatherIcon.src = "images2/snow.png"
        }


        document.querySelector(".weather").style.display = "block";
        document.querySelector(".error").style.display = "none";
        document.querySelector(".search input").value = "";
    }
}

searchBtn.addEventListener("click", ()=>{
    checkWeather(searchBox.value);
})

checkWeather();