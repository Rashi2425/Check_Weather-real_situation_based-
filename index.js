let apikey = "d2ed94bbe052108de8c71a0f60c3a847";
//https://api.openweathermap.org/data/2.5/weather?q={city name},{state code},{country code}&appid={API key}

let searchBtn = document.querySelector("#search-btn");
let resultBox = document.querySelector("#result");

searchBtn.addEventListener("click", async () => {
  let cityName = document.querySelector("#city-name").value.trim();


  if (cityName === "") {
    resultBox.innerHTML =
      `<h3 style="color: rgb(102, 32, 42); text align: center;"> Please enter a city Name</h3>`
      return
  }
  try {
    let response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apikey}&units=metric`
    );
    console.log(response);
    if (!response.ok) {
      resultBox.innerHTML = `<h3 style="color: rgb(182,32,43);text-align:center">city Not found...</h3>`;
      return;
    }

    let data = await response.json();
    console.log(data);

    resultBox.innerHTML = `
            <h2>${data.name},${data.sys.country}<h2>
            <h3>Temperature: ${data.main.temp}  </h3>
            <p><b>Wind Speed: </b>${data.wind.speed}m/s</p>
            <p><b>Humidity :</b> ${data.main.humidity}g/m<sup>3</sup></p>
            
            `;
  } catch (error) {
    console.log(error, "Error in  Fetching Data....");
  }
});
