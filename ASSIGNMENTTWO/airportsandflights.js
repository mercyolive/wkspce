//console.log("hello checking dropdown")
const fs = require('fs');
const airportData = fs.readFileSync("A2_Airports.json", "utf8");
const flightsData = fs.readFileSync("A2_Flights.json", "utf8");

//parsing the data
const airports = JSON.parse(airportData);
const flights = JSON.parse(flightsData);

//console.log(airportData); //checking the result if its parsed

//merging airport and flights

  const result = flights.map(function(sourcedestiny){
   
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


  // console.log(result);



   //creating function to map the combined data
   function mappingFunction(combinedData,operationCallback){
       const timeStamp = new Date().toISOString();
   return combinedData.map(function(newMerged){ //going each object in array
        const modifiedData = operationCallback(newMerged);
        return {
            ...modifiedData,
            modifiedData:modifiedData,
            timeStamp:timeStamp
        }
    });
    }

function addingTimestamp(newMerged){
return {
    ...newMerged
}
}
const mapped = mappingFunction(result,addingTimestamp);
console.log(mapped);

//STEP3 - ANALYSIS
//pure function -immutable(using filter)
//displaying information of allflights
function allFlightsInformation(flights){
console.log(flights)
}
allFlightsInformation(result);

//displaying Boeing 737 using includes method
function flightBoeing(flight,operationCallback){
   return flight.filter(newMerged => {
    return operationCallback(newMerged)
   });
   }
  function checkingBoeing(newMerged){
    console.log(newMerged.aircraft)
  return newMerged.aircraft.includes("Boeing 737")
  } 
  const flightBo = flightBoeing(result,checkingBoeing)
  console.log(flightBo);

 //filtering source aiport
  function source(merged,source){
    return merged.filter(ele =>{
    return ele.source_airport.name === source;
    })
  }
  const sorceAirport = source(result,"Townsville Airport");
  console.log(sorceAirport)

 //filtering destination aiport
  function destination(merged,destiny){
    return merged.filter(des =>{
        return des.destination_airport.name === destiny;
    })
  }
  const destinationAirport = destination(result,"Melbourne International Airport")
 console.log("s:",destinationAirport);

 //filtering airline
function airline(mergedData,airline){
return mergedData.filter(function(air){
return air.airline.name === airline || air.airline.origin_country === airline
})
 }
 const airlines = airline(result,"Australia");
 console.log(airlines);

 // filtering codeshare
 function codeshare(mergedData,codeValue){
 return mergedData.filter(function(code){
    return code.codeshare === codeValue;
 })
 }
 const codes= codeshare(result, true);
 console.log(codes);

//filtering aircraft
function aircraft(mergedData,aircraft){
return mergedData.filter(craft =>{
        return craft.aircraft.includes(aircraft);
    })
 }
const aircraftDetais = aircraft(result,"De Havilland Canada DHC-8-400 Dash 8Q");
 console.log(aircraftDetais);
  //time difference between airports
  function timeDifference(element){
    return Math.trunc(Math.abs(element.source_airport.timezone - element.destination_airport.timezone))
}
  const updatedMap = mappingFunction(result,timeDifference)
  console.log("time",updatedMap[0]);
  //console.log(timeDifference(result[0]));

//calculating distance between airports using haversine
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
//console.log("testingdes:",result[0]);
 //console.log("dis:",countDistance(result[0]));
const Distance =mappingFunction(result,countDistance)
console.log("distance",Distance[0])
  //max min avg
  //first finding how many flights
  function numberOfFlights(newMerged){
    const totalFlight = [];
    newMerged.forEach(function(element){ 
   const route = totalFlight.find(function(count){
return (count.source_airport_id === element.source_airport.id &&
count.destination_airport_id === element.destination_airport.id) || 
(count.source_airport_id === element.destination_airport.id &&
count.destination_airport_id === element.source_airport.id)
   });
  // console.log("current:",element.source_airport.id,element.destination_airport.id)
if(route){
  //console.log("Math",element.source_airport.id,element.destination_airport.id)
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
       // timeDifference:Math.abs(element.source_airport.timezone - element.destination_airport.timezone)
    })
}
    });
    return totalFlight;

  }
  const totalCountOfFlights =numberOfFlights(result);
  console.table(totalCountOfFlights);
  //maximum minimum average

  function averageNumberOfFlights(avg){
 const total = avg.reduce(function(sum,item){
    return sum + item.totalFlights;
 }, 0);
 //console.log("original:", avg.length);
 //console.log("total flights", avg)
 return total / avg.length;
  }
 const average = averageNumberOfFlights(totalCountOfFlights);
 //console.log("avg",average)
  //maximum flights
  function maximumNumberOfFlights(max){

  let maximum =max[0] //maximum as full object for checking
  max.forEach(function(maxFlights){
 if(maxFlights.totalFlights > maximum.totalFlights){
//maximum = maxFlights.totalFlights
maximum = maxFlights
 }
  })
  return maximum;
  };
  const maximumFlights = maximumNumberOfFlights(totalCountOfFlights)
  //console.log("maximum:",maximumFlights.totalFlights);
   //console.log("id:",maximumFlights.id);
  //console.log("between:",maximumFlights.source_iata, "+", maximumFlights.destination_iata)
  function minimumNumberOfFlights(min){
  //let minimum = Infinity
  let minimum = min[0]
  min.forEach(function(minFlights){
 if(minFlights.totalFlights < minimum.totalFlights){
//minimum = minFlights.totalFlights
minimum = minFlights;
 }
  })
  return minimum;
  }
  const minimumFlights = minimumNumberOfFlights(totalCountOfFlights);

  module.exports = {
    maximumNumberOfFlights,minimumNumberOfFlights,averageNumberOfFlights,
    countDistance,
    checkingBoeing,
    flightBoeing,source,timeDifference,numberOfFlights
  }
//console.log("minimum:",minimumFlights.totalFlights);
//console.log("between:",minimumFlights.source_iata, "+", minimumFlights.destination_iata)


