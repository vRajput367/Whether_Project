const apiKey = "b44a6836f7c9f6e552d3c5086195b8a3";

async function getWeather(){

  const city = document.getElementById("city").value.trim();
  if (!city) {
    alert("Please enter a city name.");
    return;
  }


  const url =
  `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
      alert(data.message || "Unable to load weather. Check city name or API key.");
      return;
    }

    document.getElementById("cityName").innerHTML =
      data.name;

    document.getElementById("temp").innerHTML =
      Math.round(data.main.temp) + "°C";

    document.getElementById("weather").innerHTML =
      data.weather[0].main;
    const icon =data.weather[0].icon;

    document.getElementById("weatherIcon").src =
    `https://openweathermap.org/img/wn/${icon}@4x.png`;

    document.getElementById("humidity").innerHTML =
      "Humidity: " + data.main.humidity + "%";

    document.getElementById("wind").innerHTML =
      data.wind.speed + " km/h";
    const weather = data.weather[0].main;

  if(weather=="Clouds"){
  document.body.style.background =
  "linear-gradient(135deg,#757f9a,#d7dde8)";
   }

  else if(weather=="Clear"){
  document.body.style.background =
  "linear-gradient(135deg,#f7971e,#ffd200)";
  }

  else if(weather=="Rain"){
  document.body.style.background =
  "linear-gradient(135deg,#4b79a1,#283e51)";
 }  
  } catch (error) {
    alert("Network error. Please try again.");
    console.error(error);
  }
}
const btn =
document.getElementById("darkBtn");

btn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

});