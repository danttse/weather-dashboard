let locationID=document.getElementById("locationID");
let tempID=document.getElementById("TempID");
document.getElementById("timeID").textContent=new Date().toDateString().slice(0,15);
const APIKey="a61e6070638ff5ad6ef5769501d992ab";
navigator.geolocation.getCurrentPosition(async (pos)=>{
    const lat=pos.coords.latitude;
    const lon=pos.coords.longitude;
    const urlcurrent=`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${APIKey}&units=metric`;
    const urlforce=`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${APIKey}&units=metric`;
    UpdateData(urlcurrent,urlforce);
});
document.getElementById("searchbutton").addEventListener('click',()=>
{
    const local_find=document.getElementById("localfind").value;
    GetWeatherAPI(local_find);
})
async function GetWeatherAPI(local_find) {
    const urlcurrent=`https://api.openweathermap.org/data/2.5/weather?q=${local_find}&appid=${APIKey}&units=metric`;
    const urlforce=`https://api.openweathermap.org/data/2.5/forecast?q=${local_find}&appid=${APIKey}&units=metric`;
    UpdateData(urlcurrent,urlforce);
}
async function UpdateData(urlcurrent,urlforce)
{
    const res=await fetch(urlcurrent).catch(err=>alert(err));
    const maindata=await res.json();
    document.getElementById("weathermain").textContent=maindata.weather[0].main;
    document.getElementById("weathericon").src=`https://openweathermap.org/img/wn/${maindata.weather[0].icon}@2x.png`;
    document.getElementById("visibility").textContent=`${Math.round(maindata.visibility/1000,2)} km`;
    document.getElementById("windspeed").textContent=`${maindata.wind.speed} km/h`;
    document.getElementById("humidity").textContent=`${maindata.main.humidity} %`;
    document.getElementById("pressure").textContent=`${maindata.main.pressure} mb`;
    document.getElementById("feellike").textContent=`${Math.round(maindata.main.feels_like)} °C`;
    let sunset=new Date(maindata.sys.sunset*1000);
    let sunrise=new Date(maindata.sys.sunrise*1000);
    document.getElementById("sunset").textContent=`${sunset.toLocaleTimeString('vi-VN',{
        hour:'2-digit',
        minute:'2-digit',
        hour12:false
    })}`;
    document.getElementById("sunrise").textContent=`${sunrise.toLocaleTimeString('vi-VN',{
        hour:'2-digit',
        minute:'2-digit',
        hour12:false
    })}`;
    tempID.textContent=`${Math.round(maindata.main.temp)} °C`;
    locationID.textContent=maindata.name;
    const res2=await fetch(urlforce).catch(err=>alert(err));
    const forcedata=await res2.json();
    const forcecast=document.getElementById("forcecast");
    forcecast.innerHTML=
    `<p class="normal-title text-big text-left">5-Day Forcecast</p>`;
    let i=0;
    let days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    while (i<forcedata.cnt)
    {
        ++i;
        if (forcedata.list[i].dt_txt.split(" ")[1]!="06:00:00") continue;
        alert(new Date(forcedata.list[i].dt*1000).getDay());
        forcecast.innerHTML+=
        `           <div class="forecastblock flex-row">
                        <div class="flex-row titledetail">
                            <img class="forecasticon" src="https://openweathermap.org/img/wn/${forcedata.list[i].weather[0].icon}@2x.png">
                            <div class="flex-column">
                                <p class="normal-title text-big text-left">${days[new Date(forcedata.list[i].dt*1000).getDay()]}</p>
                                <p class="normal-title text-small text-left">${forcedata.list[i].weather[0].main}</p>
                            </div>
                        </div>
                        <div class="flex-row titledetail">
                            <img class="detailicon" src="resources/humidity_icon.png">
                            <p class="normal-title text-small">${forcedata.list[i].main.humidity}%</p>
                            <img class="detailicon" src="resources/temperature_icon.png">
                            <p class="normal-title text-small">${Math.round(forcedata.list[i].main.temp)}°C<Colgroup></Colgroup></p>
                        </div>
                   </div>`;
    }
}