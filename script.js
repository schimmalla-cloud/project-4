function getWeather() {
  const input = document.getElementById("task");
  const msg = document.getElementById("msg");
  const out = document.getElementById("out");
  if (input.value.trim() === "") {
    msg.innerText = "Enter the city name";
    out.innerText = "";
    return;
  }
  msg.innerText = " Loding...";
  out.innerText = "";
  const apikey = "2d4277d4c0163ee8aa02ba0eeda6979e";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${input.value}&appid=${apikey}&units=metric`;
  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      if (data.cod === 404) {
        msg.innerText = "City was not found in the browser";
        return;
      }
      msg.innerText = "";
      out.innerHTML = `
             <li><b>
             City: </b>${data.name}</li> 
             <li><b>Tempraure: </b>${data.main.temp}°C</li>
             <li><b>Weathet:</b>
             ${data.weather[0].main}</li>
             `;
    })
    .catch(() => {
      msg.innerText = "Network  error";
    });
}
