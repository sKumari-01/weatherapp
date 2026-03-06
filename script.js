function searchWeather(){

let city=document.getElementById("cityInput").value;

if(city==="") return;

document.getElementById("city").innerText=city;

let temp=Math.floor(Math.random()*15)+20;
let humidity=Math.floor(Math.random()*40)+40;
let wind=Math.floor(Math.random()*10)+5;

document.getElementById("temp").innerText=temp+"°C";
document.getElementById("humidity").innerText=humidity+"%";
document.getElementById("wind").innerText=wind+" km/h";

}

function toggleDark(){

document.body.classList.toggle("dark");

}