 const flightUrl = "A2_Flights.json";
 const airportUrl = "A2_Airports.json";
function combinedDataHtm(flights,airports){
  const htmlData = flights.map(function(sourcedestiny){
   
   const src = airports.find(srcid => {
    return srcid.id === sourcedestiny.source_airport_id});
  
   const des = airports.find(desid => {
    return desid.id === sourcedestiny.destination_airport_id;});
   return{
    source_airport:src,
    destination_airport:des,
    codeshare:sourcedestiny.codeshare,
    aircraft:sourcedestiny.aircraft,
    airline:{
        code:sourcedestiny.airline,
        name:sourcedestiny.airline_name,
        origin_country:sourcedestiny.airline_country
    }
   }
});
return htmlData 
}
 let airports;
 let flights;
 let htmlData;

 //retrieving the flights
 fetch(flightUrl).then(response =>response.json())
 .then(data => {
flights = data;
 console.log("flights loaded")
//console.log(flights);
return fetch(airportUrl);
 })
 .then(function(response){
    return response.json();
 })
 .then(function(data){
    airports = data;
    //console.log(airports);
     htmlData = combinedDataHtm(flights,airports);
     divResults(htmlData)
     const allSourcflightsCity = airportCity(htmlData)
     //airports dropdown display
     
    cityDisplayDiv(allSourcflightsCity) //all airports display in default

    const timeDifferenceBtn = mappingFunction(htmlData,timeDifference) //timedifference function

    
const filterSourceCountry = document.getElementById("filterSourceAirportSelect");
const filterDestinationCountry = document.getElementById("filterDestinationAirportSelect");
const filteredAirline = document.getElementById("filterAirlineSelect");
const filteredAircraft = document.getElementById("filterAircraftSelect");

//search airport
const filterCity = document.getElementById("filterCitySelect");
for (index=0; index<allSourcflightsCity.length;index++){
const filterCityValue = document.createElement("option")
filterCityValue.value = allSourcflightsCity[index].city;
filterCityValue.textContent = allSourcflightsCity[index].city;
filterCity.appendChild(filterCityValue)
     }
//flight count, distance, time html display
 const ButtonsDiv = document.getElementById("result-div") ;
const flightCount = document.getElementById("flightCount");
flightCount.addEventListener("click",function(){
    ButtonsDiv.innerHTML ="";
     const totalCountOfFlights =numberOfFlights(htmlData);
 
     const average = averageNumberOfFlights(totalCountOfFlights);
     const maximumFlights = maximumNumberOfFlights(totalCountOfFlights);
     const minimumFlights = minimumNumberOfFlights(totalCountOfFlights);
     const topRoutes = topTenBusiestRoutes(totalCountOfFlights)
    // console.log(maximumFlights.totalFlights)

   ButtonsDiv.innerHTML += "<h3>Flights between city pair statistics: </h3>" +
   "<p><strong>Maximum:</strong> " + maximumFlights.totalFlights + "</p>" +
   "<p><strong>Minimum:</strong> " + minimumFlights.totalFlights + "</p>" +
   "<p><strong>Average:</strong> " + average + "</p>" +
   "<h3>Top ten busiest routes: </h3>"

   for(let i = 0; i< topRoutes.length;i++){
    ButtonsDiv.innerHTML += "<p>" + topRoutes[i].source_iata + " -> " +
    topRoutes[i].destination_iata +
    " : " +
    topRoutes[i].totalFlights + "</p>"
   }

})
//distance display
const distanceButton = document.getElementById("distance");
distanceButton.addEventListener("click",function(){
    const totalCountOfDistance =numberOfFlights(htmlData);
    ButtonsDiv.innerHTML ="";
     //distance
     console.log(totalCountOfDistance[0])
    const greatDistance = totalCountOfDistance.slice();

    greatDistance.sort(function(a, b){
        return b.totalDistance - a.totalDistance;
    })
    const greatestDistance = greatDistance.slice(0, 10);
    ButtonsDiv.innerHTML = "<h3>Top ten Greatest Distance</h3>"
    for(let i=0; i<greatestDistance.length;i++){
        ButtonsDiv.innerHTML += "<p>" +
        greatestDistance[i].source_iata + " -> " +
        greatestDistance[i].destination_iata + " -> " +
        greatestDistance[i].totalDistance + " -> " +
        "</p>";
    }
})
//top 10 greatest time difference
const timeButton = document.getElementById("timeDifference");
timeButton.addEventListener("click",function(){
    const totalTimeDifference =numberOfFlights(htmlData);
    ButtonsDiv.innerHTML ="";

    const timeDifferenceSorting = totalTimeDifference.slice();

    timeDifferenceSorting.sort(function(a, b){
        return b.timeDifference - a.timeDifference;
    })
    const greatestTimeDifference = timeDifferenceSorting.slice(0, 10);
    ButtonsDiv.innerHTML = "<h3>Top ten Greatest Distance</h3>"
    for(let i=0; i<greatestTimeDifference.length;i++){
        ButtonsDiv.innerHTML += "<p>" +
        greatestTimeDifference[i].source_iata + " -> " +
        greatestTimeDifference[i].destination_iata + " -> " +
        greatestTimeDifference[i].timeDifference + " -> " +
        "</p>";
    }
})
//drop down option
const avoidSourceDuplicates = []
const avoidEndDuplicates = []
const avoidAirlineDuplicates = []
const avoidAircraftDuplicates = []
for(let index=0; index < htmlData.length; index++){
    if(!avoidSourceDuplicates.includes(htmlData[index].source_airport.name)){
        avoidSourceDuplicates.push(htmlData[index].source_airport.name)
 const option = document.createElement("option");
 option.value = htmlData[index].source_airport.name;
option.textContent = htmlData[index].source_airport.name;
filterSourceCountry.appendChild(option);
    }
     if(!avoidEndDuplicates.includes(htmlData[index].destination_airport.name)){
        avoidEndDuplicates.push(htmlData[index].destination_airport.name)
 const desOption = document.createElement("option");
desOption.value = htmlData[index].destination_airport.name;
desOption.textContent = htmlData[index].destination_airport.name
filterDestinationCountry.appendChild(desOption);
     }
      if(!avoidAirlineDuplicates.includes(htmlData[index].airline.name)){
        avoidAirlineDuplicates.push(htmlData[index].airline.name)
const airlineOption = document.createElement("option");
airlineOption.value =htmlData[index].airline.name;
airlineOption.textContent = htmlData[index].airline.name;
filteredAirline.appendChild(airlineOption);
      }
      const aircraftIndex = htmlData[index].aircraft[0]
       if(!avoidAircraftDuplicates.includes(aircraftIndex)){
        avoidAircraftDuplicates.push(aircraftIndex)
const aircraftOption = document.createElement("option");
aircraftOption.value =aircraftIndex
aircraftOption.textContent = aircraftIndex
filteredAircraft.appendChild(aircraftOption)
       }
//search Airport duplicate avoiding display
// for (let i =0; i<allSourcflightsCity.length;i++){
    
// }

}

const searchFlightButton = document.getElementById("searchFlights");
searchFlightButton.addEventListener("click",function(){
    selectDropdown();
})

function selectDropdown(){
    const selectedSrc = filterSourceCountry.value;
    const selectedDestiny = filterDestinationCountry.value;
    const selectedAirline = filteredAirline.value;
    const selectedAircraft = filteredAircraft.value

    let filtered = htmlData;

    if(selectedSrc !== "any"){
       filtered = filtered.filter(function(srcName){
    return srcName.source_airport.name === selectedSrc;
   })
   //console.log("sr",filtered)
   }
     if(selectedDestiny !== "any"){
        filtered = filtered.filter(function(desName){
    return desName.destination_airport.name === selectedDestiny;
   })
   //console.log("es",filtered)
    }
     if(selectedAirline !== "any"){
        filtered = filtered.filter(function(airlineName){
    return airlineName.airline.name === selectedAirline;
   })
   //console.log("airl",filtered)
    }
     if(selectedAircraft !== "any"){
        filtered = filtered.filter(function(aircraftName){
    return aircraftName.aircraft[0] === selectedAircraft
   })
   //console.log("air",filtered)
    }
 divResults(filtered) 
    
    console.log(filtered)
   //calling divsresults here
}
//search input event
//search functionality

const searchAirportButton = document.getElementById("searchAirport")

const filterCitySearch = document.getElementById("filterSearchTermInput")

//search airport name
   function searchAirportname(){

    const airportDropdown = filterCity.value
    const typeInsearch = filterCitySearch.value.toLowerCase();
  
    //if there is no search text
  if (airportDropdown !== "any"){
    const airportName = allSourcflightsCity.filter(function(cityName){
        return cityName.city === airportDropdown
    
    })
cityDisplayDiv(airportName)

  } else if(typeInsearch !== ""){
    const airportName = allSourcflightsCity.filter(function(city){
        return city.city.toLowerCase().includes(typeInsearch) ||
        city.iata.toLowerCase().includes(typeInsearch)
    })
cityDisplayDiv(airportName)
  } else {
cityDisplayDiv(allSourcflightsCity)
  }
  
   }
   //drop down search
  searchAirportButton.addEventListener("click",searchAirportname)
//search area
  filterCitySearch.addEventListener("input",function(){
    filterCity.value ="any"
})
 })
 
 .catch(function(error){
    console.log(error)
 });
function cityDisplayDiv(data){
    const airportFilterDisplay = document.getElementById("airportFilterDisplayDiv");
airportFilterDisplay.textContent = "";
 airportFilterDisplay.style.backgroundColor = "";
if(data.length === 0){
    airportFilterDisplay.textContent = "no matching airports found";
    airportFilterDisplay.style.backgroundColor = "red";
    return
}
for (let index = 0; index < data.length; index ++){
    const cityDiv = document.createElement("div")

    const SourceName = document.createElement("p")
    SourceName.textContent = "Name: " + data[index].name

    const Srccity = document.createElement("p")
    Srccity.textContent = "City: " + data[index].city

    const sourceLatitude = document.createElement("p")
    sourceLatitude.textContent = "Latitude: " + data[index].latitude

    const sourceLongitude = document.createElement("p")
    sourceLongitude.textContent = "Longitude: " + data[index].longitude

    const sourceAltitude = document.createElement("p")
    sourceAltitude.textContent = "Altitude: " + data[index].altitude

    const SourceIata = document.createElement("p")
    SourceIata.textContent = "Iata: " + data[index].iata

    const SourceTimezone = document.createElement("p")
    SourceTimezone.textContent = "Timezone: " + data[index].timezone;

    cityDiv.appendChild(SourceName)
    cityDiv.appendChild(SourceIata)
    cityDiv.appendChild(Srccity)
    cityDiv.appendChild(sourceLatitude)
    cityDiv.appendChild(sourceLongitude)
    cityDiv.appendChild(sourceAltitude)
    cityDiv.appendChild(SourceTimezone)

    airportFilterDisplay.appendChild(cityDiv)

}
}
//displaying searched results
function divResults(divdata){
    const div = document.getElementById("flightFilterDisplayDiv")
    div.innerHTML ="";
    div.style.backgroundColor = "";
    if(divdata.length === 0){
       
      div.textContent ="No matching flights found for the selected, please try different selection";
      div.style.backgroundColor = "red"; 
      return
    }

    const toGetDistanceRow = numberOfFlights(htmlData)
    let output = "";
for(let index =0;index<divdata.length;index++){

      const route = toGetDistanceRow.find(function(count){
return (count.source_airport_id === divdata[index].source_airport.id &&
count.destination_airport_id === divdata[index].destination_airport.id) || 
(count.source_airport_id === divdata[index].destination_airport.id &&
count.destination_airport_id === divdata[index].source_airport.id)
   });
  //  const p = document.createElement("p");
   // p.textContent = "ret",divdata[index].source_airport.name
    // p.textContent = `${divdata[index].source_airport.name}, ${divdata[index].destination_airport.name},
    // ${divdata[index].airline.name},${divdata[index].aircraft}`
    output += "<p><strong>Source airport:</strong>" + divdata[index].source_airport.name + "</p>" +
    "<p><strong>Destination airport:</strong>" + divdata[index].destination_airport.name + "</p>" +
    "<p><strong> Airline:</strong>" + divdata[index].airline.name + "</p>" +
    "<p><strong>Aircraft:</strong>" + divdata[index].aircraft[0] + "</p>" +
    "<p><strong>Distance(KM):</strong>" + route.totalDistance + "</p>" +
"<hr>"

   // div.appendChild(p)
}
div.innerHTML = output
}

//to avoid duplicate city names
function airportCity(data){
    let airportCity = [];

    for (let index=0; index < data.length; index++){
        const sourceId = data[index].source_airport;
        
         const filter = airportCity.find(function(item){
            return item.name === sourceId.name
         });
         if(!filter){
            airportCity.push(sourceId)
         }
        
    }
    return airportCity;
}
//distance, time Zone,total flights, and statistics
//mapping and adding timestamp
 function mappingFunction(combinedData,operationCallback){
       const timeStamp = new Date().toISOString();
   return combinedData.map(function(newMerged){ //going each object in array
        const modifiedData = operationCallback(newMerged);
        return {
            ...modifiedData,
            timeStamp:timeStamp
        }
    });
    }
   
//distance calculation
function radians(degrees){
    return degrees * Math.PI / 180;
}
function countDistance(value){
const sourceLatitude = radians(value.source_airport.latitude);
const destinyLatitude = radians(value.destination_airport.latitude);

const latitudeSrcDis = radians(value.destination_airport.latitude - value.source_airport.latitude);
const longitudeSrcDis = radians(value.destination_airport.longitude - value.source_airport.longitude);
 const a = 
 Math.sin(latitudeSrcDis / 2) *
 Math.sin(latitudeSrcDis / 2) +
 Math.cos(sourceLatitude) *
 Math.cos(destinyLatitude) *
 Math.sin(longitudeSrcDis / 2) *
 Math.sin(longitudeSrcDis / 2) ;
 const totalDistance = 2 * 6371 * Math.asin(Math.sqrt(a));

 return totalDistance;
 
}

 //time difference between airports
  function timeDifference(element){
    return Math.trunc(Math.abs(element.source_airport.timezone - element.destination_airport.timezone))
}
//counting numberOfFlights
 function numberOfFlights(newMerged){
    const totalFlight = [];
    newMerged.forEach(function(element){ 
   const route = totalFlight.find(function(count){
return (count.source_airport_id === element.source_airport.id &&
count.destination_airport_id === element.destination_airport.id) || 
(count.source_airport_id === element.destination_airport.id &&
count.destination_airport_id === element.source_airport.id)
   });
if(route){
    route.totalFlights++;
}else{
    totalFlight.push({
        id:totalFlight.length + 1,
        source_airport_id:element.source_airport.id,
        destination_airport_id:element.destination_airport.id,
        source_iata:element.source_airport.iata,
        destination_iata:element.destination_airport.iata,
        totalFlights:1,
        totalDistance:countDistance(element),
        timeDifference:timeDifference(element),
    })
}
    });
    return totalFlight;

  }

   function averageNumberOfFlights(avg){
 const total = avg.reduce(function(sum,item){
    return sum + item.totalFlights;
 }, 0);

 return total / avg.length;
  }
 
  //maximum flights
function maximumNumberOfFlights(max){
  let maximum =max[0] //maximum as full object for checking
  max.forEach(function(maxFlights){
 if(maxFlights.totalFlights > maximum.totalFlights){
maximum = maxFlights
 }
  })
  return maximum;
  };
  

  //minimum numberofFlights
  function minimumNumberOfFlights(min){
  let minimum = min[0]
  min.forEach(function(minFlights){
 if(minFlights.totalFlights < minimum.totalFlights){
minimum = minFlights;
 }
  })
  return minimum;
  }
  function topTenBusiestRoutes(data){
    const topTenRes = data.slice();
    
    topTenRes.sort(function(a, b){
       return b.totalFlights - a.totalFlights
    })
    return topTenRes.slice(0, 10) //don't want to change flights data when sorting
  }
  //calling three buttons for html display
 
//   function timeDifferenceButton(data){
// const time = document.getElementById("timeDifference")
//   }
//   function distanceButton(data){
// const distance = document.getElementById("distance")
//   }

//max min avg of distance
// function averageNumberOfFlights(avg){
//  const total = avg.reduce(function(sum,item){
//     return sum + item.totalFlights;
//  }, 0);

//  return total / avg.length;
//   }
 
//   //maximum flights
// function maximumNumberOfFlights(max){
//   let maximum =max[0] //maximum as full object for checking
//   max.forEach(function(maxFlights){
//  if(maxFlights.totalFlights > maximum.totalFlights){
// maximum = maxFlights
//  }
//   })
//   return maximum;
//   };
  

//   //minimum numberofFlights
//   function minimumNumberOfFlights(min){
//   let minimum = min[0]
//   min.forEach(function(minFlights){
//  if(minFlights.totalFlights < minimum.totalFlights){
// minimum = minFlights;
//  }
//   })
//   return minimum;
//   }
 
