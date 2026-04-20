// `https:api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=ca018df54353f065aaed7d802825b8be`



function fetchApi(cityName){
 let res =  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=ca018df54353f065aaed7d802825b8be`)

 res
 .then(res=>res.json())
 .then(data => RenderData(data))
 .then(data =>console.log(data))
 .catch(err=>console.log(err))
   
}


function getData(){
  let cityName = document.getElementById('inp1').value
  fetchApi(cityName)
}


function RenderData(data){
  let iconcode = data.weather[0].icon
 document.querySelector('.container').innerHTML = 
  `
   <div class="body">
    <img src="https://openweathermap.org/img/wn/${iconcode}@4x.png"  alt="">
      <h1 class="text-light ">${data.main.temp.toFixed(2)}°C</h1>
      <h2 class="text-light name">${data.name}</h2>
      
      <div class="bottom mt-2">
        <h3 class="me-2 text-light">${data.sys.country}</h3>
        <h3 class="ms-1 text-light">${data.weather[0].main}</h3>
      </div>
       <div class="bottom mt-1 mb-2">
        <h3 class="me-3 text-light humdity">Desc : ${data.weather[0].description}</h3>
        <h3 class="ms-3 text-light wind">Wind speed</h3>
      </div>
      </div>
  `
}


//  <div class="card-body text-center " >
//     <img src="https://openweathermap.org/img/wn/${iconcode}@2x.png" />
//       <h5 class="card-title">${data.name} </h5>
//       <p class="card-text">${data.sys.country}</p>
//     </div>
//     <div class="card-body text-center border">
//       <p  class="card-link btn border-end">${data.weather[0].main}</p>
//       <p  class="card-link btn">${data.weather[0].description}</p>
//        <p  class="card-link btn">${data.weather[0].temp}</p>
//     </div>