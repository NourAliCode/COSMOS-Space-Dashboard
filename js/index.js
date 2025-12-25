// WRITE YOUR JS CODE HERE
let launches=document.querySelector("#launches");
let todayInSpace=document.querySelector("#today-in-space");
let launchesGrid=document.querySelector("#launches-grid");
let plantDesc=document.querySelector("#planet-detail-description");
let plantImage=document.querySelector("#planet-detail-image");
let plantDistance=document.querySelector("#planet-distance");
let plantRadius=document.querySelector("#planet-radius");
let plantMass=document.querySelector("#planet-mass");
let plantDensity=document.querySelector("#planet-density");
let plantMassSA=document.querySelector("#planet-massSA");
let plantDensitySA=document.querySelector("#planet-densitySA");
let plantOrbitalPeriod=document.querySelector("#planet-orbital-period");
let plantRotation=document.querySelector("#planet-rotation");
let plantMoons=document.querySelector("#planet-moons");
let plantGravity=document.querySelector("#planet-gravity");
let plantGravitySA=document.querySelector("#planet-gravitySA");
let plantDiscoverer=document.querySelector("#planet-discoverer");
let plantDiscoveryDate=document.querySelector("#planet-discovery-date");
let plantBodyType=document.querySelector("#planet-body-type");
let planetVolume=document.querySelector("#planet-volume");
let axialTilt=document.querySelector("#axialTilt");
let planetPerihelion=document.querySelector("#planet-perihelion");
let planetAphelion=document.querySelector("#planet-aphelion");
let planetEccentricity=document.querySelector("#planet-eccentricity");
let planetInclination=document.querySelector("#planet-inclination");
let planetAxialTilt=document.querySelector("#planet-axial-tilt");
let planetTemp=document.querySelector("#planet-temp");
let planetEscape=document.querySelector("#planet-escape");
let plantName=document.querySelector("#planet-detail-name");
let sidebarToggle=document.querySelector("#sidebar-toggle");

let links=document.querySelectorAll(" nav a");
let sections=document.querySelectorAll("section");
let planetCard=document.querySelectorAll(".planet-card");


console.log();

//sidebar-toggle
sidebarToggle.addEventListener("click",function(){
    document.querySelector("#sidebar").style.cssText="transform: translate(0);"
});
    
window.addEventListener("resize", () => {
    const currentWidth = document.documentElement.clientWidth;
    if (currentWidth > 1024) {
        document.querySelector("#sidebar").style.cssText="transform: translate(0);";
    }
    if (currentWidth < 1024) {
        document.querySelector("#sidebar").style.cssText="transform: translate(-100%);";
    }
});

function madia(){
    const currentWidth = document.documentElement.clientWidth;
    if (currentWidth < 1024) {
        document.querySelector("#sidebar").style.cssText="transform: translate(-100%);";
    }
}

   
//open sections
function currantSection(ele ,hid1,hid2){
        sections[ele].classList.remove("hidden");
        sections[hid1].classList.add("hidden");
        sections[hid2].classList.add("hidden");;
}
function actbtn(act,not1,not2){
    links[act].classList.add("activebtn");
    links[not1].classList.remove("activebtn");
    links[not2].classList.remove("activebtn");

}
    links[0].addEventListener("click",function(){ 
    actbtn(0,1,2)
    currantSection(0,1,2)
    madia()
    });
    links[1].addEventListener("click",function(){
    actbtn(1,0,2) 
    currantSection(1,0,2)
    madia()
    });
    links[2].addEventListener("click",function(){ 
    actbtn(2,0,1)
    currantSection(2,0,1)
    madia()
    });

//section one
let dayImage=[];
async function getdayImage(){
    try{
        var res=await fetch("https://api.nasa.gov/planetary/apod?api_key=nFE7m1b9JaCjpJtVIiTHEq4CPyeRzWPOyNXqSAM6");
        var data=await res.json();
       dayImage=data;
        // console.log(dayImage);
         localStorage.setItem("dayImage",JSON.stringify(dayImage));     
    }
    catch(error){
       // document.querySelector("#launches").innerHTML=`<div class="d-flex justify-content-center align-items-center min-vh-100"><h1 class="alert alert-danger">No Internet</h1></div>`;
    }
}
getdayImage()
dayImage=JSON.parse(localStorage.getItem("dayImage"));
displayImgData()
function displayImgData(){
   let img="";
   img=`<div>
         <img
                  id="apod-image"
                  class="w-full h-full object-cover"
                  src="${dayImage.url}"
                  alt="Astronomy Picture of the Day"
                /></div>`
                document.querySelector("#apod-loading").innerHTML=img;
document.querySelector("#apod-explanation").innerHTML=dayImage.explanation;
document.querySelector("#apod-title").innerHTML=dayImage.title;
document.querySelector("#apod-date-detail").innerHTML=`<i class="far fa-calendar mr-2"></i>${dayImage.date}`;
document.querySelector("#apod-date-info").innerHTML=`${dayImage.date}`;
document.querySelector(".curntDate").innerHTML=`${dayImage.date}`;
document.querySelector(".date-input-wrapper").innerHTML=` <input
                                                                type="date"
                                                                id="apod-date-input"
                                                                class="custom-date-input"
                                                                value="${dayImage.date}"
                                                                max=""
                                                                min="1995-06-16"
                                                              />
                                                              <span class="text-sm">${dayImage.date}</span>`;
}
//img fulle Rsolution
document.querySelector("#fulleRsolution").addEventListener("click",function(){
  window.open(`${dayImage.url}`, "_blank");
})

//


 //section two
let dataLaunches=[];
async function getdataLaunches(){
    try{
        var res=await fetch("https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=10");
        var data=await res.json();
       dataLaunches=data.results;
        console.log(dataLaunches);
         localStorage.setItem("PlantsLaunches",JSON.stringify(dataLaunches));
         
    }
    catch(error){
       // document.querySelector("#today-in-space").innerHTML=`<div class="d-flex justify-content-center align-items-center min-vh-100"><h1 class="alert alert-danger">No Internet</h1></div>`;
    }
}
//
dataLaunches=JSON.parse(localStorage.getItem("PlantsLaunches"));
getdataLaunches();
displaymissions();
function format(date){
  const formatter = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC' 
});

return formatter.format(new Date(date));
}
function time(time){
const isoString = time;
const date = new Date(isoString);

const options = { 
  hour: 'numeric', 
  minute: '2-digit', 
  hour12: true, 
  timeZone: 'UTC' 
};
return date.toLocaleTimeString('en-US', options);
}
console.log(dataLaunches[0]);
function displaymissions(){
  let flight="";
  flight=` <div
              class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all"
            >
              <div
                class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
              ></div>
              <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
                <div class="flex flex-col justify-between">
                  <div>
                    <div class="flex items-center gap-3 mb-4">
                      <span
                        class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2"
                      >
                        <i class="fas fa-star"></i>
                        Featured Launch
                      </span>
                      <span
                        class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold"
                      >
                        Go
                      </span>
                    </div>
                    <h3 class="text-3xl font-bold mb-3 leading-tight">
                      ${dataLaunches[0].name}
                    </h3>
                    <div
                      class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400"
                    >
                      <div class="flex items-center gap-2">
                        <i class="fas fa-building"></i>
                        <span>${dataLaunches[0].launch_service_provider.name}</span>
                      </div>
                      <div class="flex items-center gap-2">
                        <i class="fas fa-rocket"></i>
                        <span>${dataLaunches[0].rocket.configuration.name}</span>
                      </div>
                    </div>
                    <div class="grid xl:grid-cols-2 gap-4 mb-6">
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-calendar"></i>
                          Launch Date
                        </p>
                        <p class="font-semibold">${format(dataLaunches[0].net)}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-clock"></i>
                          Launch Time
                        </p>
                        <p class="font-semibold">${ time(dataLaunches[0].net)}  UTC</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-map-marker-alt"></i>
                          Location
                        </p>
                        <p class="font-semibold text-sm">${dataLaunches[0].pad.name.split(" ").splice(0,4).join(" ")}, ${dataLaunches[0].pad.country.name}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-globe"></i>
                          Country
                        </p>
                        <p class="font-semibold">${dataLaunches[0].pad.country.name}</p>
                      </div>
                    </div>
                    <p class="text-slate-300 leading-relaxed mb-6">
                      ${dataLaunches[0].mission.description}
                    </p>
                  </div>
                  <div class="flex flex-col md:flex-row gap-3">
                    <button
                      class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2"
                    >
                      <i class="fas fa-info-circle"></i>
                      View Full Details
                    </button>
                    <div class="icons self-end md:self-center">
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="far fa-heart"></i>
                      </button>
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="fas fa-bell"></i>
                      </button>
                    </div>
                  </div>
                </div>
                <div class="relative">
                  <div
                    class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50"
                  >
                    <!-- Placeholder image/icon since we can't load external images reliably without correct URLs -->
                    <div
                      class="flex items-center justify-center h-full min-h-[400px] bg-slate-800 position-relative"
                    > 
                      <img id="apod-image"class="w-full h-full object-cover"
                      src="${dataLaunches[0].image.image_url}"
                      alt="Astronomy Picture of the Day"/>
                      <i class="fas  fa-rocket text-9xl text-slate-700/50 position-absolute hidden"></i>
                    </div>
                    <div
                      class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"
                    ></div>
                  </div>
                </div>
              </div>
            </div>`
    let cartona="";
    for(let i=1;i<dataLaunches.length;i++) {
      let imgUrl;
      if (dataLaunches[i] && dataLaunches[i].image) {
     imgUrl = dataLaunches[i].image.image_url;
    } else{
      imgUrl="./images/launch-placeholder.png";
    }
        cartona+=`<div
              class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
            >
              <div
                class="relative h-48 bg-slate-900/50 flex items-center justify-center"
              >
                <i class="fas fa-space-shuttle text-5xl text-slate-700 hidden"></i>
                 <img id="apod-image"class="w-full h-full object-cover"
                  src="${imgUrl}"
                  alt="Astronomy Picture of the Day"/>
                <div class="absolute top-3 right-3">
                  <span
                    class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                  >
                    Go
                  </span>
                </div>
              </div>
              <div class="p-5">
                <div class="mb-3">
                  <h4
                    class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                  >
                    ${dataLaunches[i].name}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                    ${dataLaunches[i].launch_service_provider.name}
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">${format(dataLaunches[i].net)}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">${ time(dataLaunches[i].net)} UTC</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">${dataLaunches[i].name.split("|")[0].trim()}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">${dataLaunches[i].pad.location.name}</span>
                  </div>
                </div>
                <div
                  class="flex items-center gap-2 pt-4 border-t border-slate-700"
                >
                  <button
                    class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                  >
                    Details
                  </button>
                  <button
                    class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>`
    }
    document.querySelector("#featured-launch").innerHTML=flight;
    document.querySelector("#launches-grid").innerHTML=cartona;
}

//section three

let dataList=[];
async function getdata(){
    try{
        var res=await fetch("https://solar-system-opendata-proxy.vercel.app/api/planets")
        var data=await res.json();
       dataList=data.bodies;
        console.log(dataList);
         localStorage.setItem("PlantsData",JSON.stringify(dataList));
    }
    catch(error){
       // document.querySelector("#planets").innerHTML=`<div class="d-flex justify-content-center align-items-center min-vh-100"><h1 class="alert alert-danger">No Internet</h1></div>`;
    }
}
dataList=JSON.parse(localStorage.getItem("PlantsData"));
console.log(dataList[0])
getdata();


//section three

function plantDtat(plant){
    //planet-detail-name
    plantName.innerHTML=dataList[plant].englishName;
    //planet-detail-description
    plantDesc.innerHTML=dataList[plant].description;
    //planet-detail-image
    plantImage.setAttribute("src",dataList[plant].image)
    //planet-distance
    plantDistance.innerHTML=Number((dataList[plant].semimajorAxis/ 1000000).toFixed(1))+"M km";
    //planet-radius
    plantRadius.innerHTML=Math.round(dataList[plant].meanRadius)+" km";
    //planet-mass
    plantMass.innerHTML=dataList[plant].mass.massValue+" ×  10^"+dataList[plant].mass.massExponent+" kg";
    plantMassSA.innerHTML=dataList[plant].mass.massValue+" ×  10^"+dataList[plant].mass.massExponent+" kg";
    //planet-density
    plantDensity.innerHTML=Math.round(dataList[plant].density * 100) / 100 +" g/cm³";
    plantDensitySA.innerHTML=dataList[plant].density+" g/cm³";
    //planet-orbital-period
    plantOrbitalPeriod.innerHTML=(dataList[plant].sideralOrbit).toFixed(2)+" days";
    //planet-rotation
    plantRotation.innerHTML=(dataList[plant].sideralRotation).toFixed(2)+" hours";
    //planet-moons
    if(dataList[plant].moons===null){
        plantMoons.innerHTML="0"
    }
    else{
         plantMoons.innerHTML=dataList[plant].moons.length;
    }
    //planet-gravity
    plantGravity.innerHTML=(dataList[plant].gravity).toFixed(2)+" m/s²";
    plantGravitySA.innerHTML=(dataList[plant].gravity).toFixed(2)+" m/s²";
    //planet-discoverer
    if(dataList[plant].discoveredBy===""){
         plantDiscoverer.innerHTML="Known since antiquity"
    }
    else{
        plantDiscoverer.innerHTML=dataList[plant].discoveredBy;
    }
    //planet-discovery-date
    if(dataList[plant].discoveryDate===""){
         plantDiscoveryDate.innerHTML="Ancient times"
    }
    else{
        plantDiscoveryDate.innerHTML=dataList[plant].discoveryDate;
    }
    //planet-body-type
    plantBodyType.innerHTML=dataList[plant].bodyType;
    //planet-volume
    planetVolume.innerHTML=dataList[plant].vol.volValue+" ×  10^"+ dataList[plant].vol.volExponent+" km³";
    //axialTilt
    axialTilt.innerHTML=dataList[plant].axialTilt+"°";
    //Perihelion
    planetPerihelion.innerHTML=Number((dataList[plant].perihelion / 1000000)).toFixed(1)+"M km";
    //planet-aphelion
    planetAphelion.innerHTML=Number((dataList[plant].aphelion / 1000000)).toFixed(1)+"M km";
    //planet-eccentricity
    
    planetEccentricity.innerHTML=(dataList[plant].eccentricity).toFixed(5) ;
    //planet-inclination
    if(dataList[plant].inclination===0){
         planetInclination.innerHTML="N/A";
    }
    else{
        planetInclination.innerHTML=dataList[plant].inclination.toFixed(2)+"°" ;
    }
    //planet-axial-tilt
    planetAxialTilt.innerHTML=dataList[plant].axialTilt+"°";
    //planet-temp 
    if(dataList[plant].avgTemp===0){
         planetTemp.innerHTML="N/A";
    }
    else{
        planetTemp.innerHTML=dataList[plant].avgTemp+"°C";
    }
    //planet-escape
    planetEscape.innerHTML= Number((dataList[plant].escape / 1000).toFixed(2))+" km/s";
    // console.log(dataList[0].axialTilt);

}
planetCard[0].addEventListener("click",function(){
    plantDtat(0)
});
planetCard[1].addEventListener("click",function(){
    plantDtat(1)
});
planetCard[2].addEventListener("click",function(){
    plantDtat(2)
});
planetCard[3].addEventListener("click",function(){
    plantDtat(3)
});
planetCard[4].addEventListener("click",function(){
    plantDtat(4)
});
planetCard[5].addEventListener("click",function(){
    plantDtat(5)
});
planetCard[6].addEventListener("click",function(){
    plantDtat(6)
});
planetCard[7].addEventListener("click",function(){
    plantDtat(7)
});