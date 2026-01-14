const btn = document.getElementById("Onbutton");
const input = document.getElementById("input");

const city = document.getElementById("city-name");
const time = document.getElementById("city-time");
const temp = document.getElementById("city-temp");

async function getData(cityName) {
  const response = await fetch(
    `https://api.weatherapi.com/v1/current.json?key=a2449730dfaf493aa73182502261301&q=${cityName}&aqi=yes`
  );

  return await response.json();
}

btn.addEventListener("click", async () => {
  const value = input.value;
  const result = await getData(value);

  city.innerText = `${result.location.name}, ${result.location.country}`;
  time.innerText = result.location.localtime;
  temp.innerText = result.current.temp_c + " °C";
});
