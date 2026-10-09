const { maximumNumberOfFlights,minimumNumberOfFlights,
    averageNumberOfFlights,countDistance,checkingBoeing,
    flightBoeing,source,timeDifference,numberOfFlights
 } = require ("./airportsandflights");

test ("Maximum number of flights",function(){
    const maximArrayOfObject =[
      { totalFlights: 1},
      { totalFlights: 2},  
      { totalFlights: 4},
      { totalFlights: 17}
    
    ]
    const result = maximumNumberOfFlights(maximArrayOfObject);
    expect(result.totalFlights).toBe(17);
})
test ("minimum number of flights",function(){
    const minArrayOfObject =[
      { totalFlights: 1},
      { totalFlights: 2},  
      { totalFlights: 4},
      { totalFlights: 17}
     
    ]
    const result = minimumNumberOfFlights(minArrayOfObject);
    expect(result.totalFlights).toBe(1);
})
test ("average number of flights",function(){
    const averageFlighNumber =[
      { totalFlights: 20},
      { totalFlights: 30},
      { totalFlights: 40},  
      ]
    const result = averageNumberOfFlights(averageFlighNumber);
    expect(result).toBe(30); //returns a number
})
test ("calculating distance using radiance butnie and kni",function(){
    const distance = {
        source_airport:{
            latitude:-40.9989013671875,
            longitude:145.731002807617
            // latitude:0,
            // longitude:0
        },
         destination_airport:{
            latitude:-39.877498626709,
            longitude:143.878005981445
            // latitude:1,
            // longitude:1
        }
    }
    const result = countDistance(distance);
    expect(result).toBeCloseTo(200.35); //returns a number
})
//flights which use a Boeing 737
test ("filter certain criteria",function(){
    const newMerged =[
      { aircraft: "Boeing 737"},
      { aircraft: "Fairchild Swearingen Metroliner" }
     
      ];
    const result = flightBoeing(newMerged,checkingBoeing);
    expect(result[0].aircraft).toBe("Boeing 737"); //returns a number
})
// TESTING query based on the source
test ("query based on the source",function(){
    const newMerged =[
        {
       source_airport: { 
        name: "Townsville Airport"}
     },
     { source_airport: { name: "Wagga Wagga City Airport"} }
   
    ]  
     const result = source(newMerged,"Townsville Airport");
    expect(result[0].source_airport.name).toBe("Townsville Airport"); //returns a number
})
// time difference
test ("time difference between a pair of airports",function(){
   const time = {
        source_airport:{
            timezone:10,
         },
         destination_airport:{
            timezone:5,
            }
    }
    const result = timeDifference(time,5);
    expect(result).toBeCloseTo(5);//returns a number
})
//checking one route with three trips
test ("number of flights between a pair of airports",function(){
   const totalFlight = [
        {
            source_airport:{id:3339,iata:"MEL",},
            destination_airport:{id:3361,iata:"SYD"}
            
        },
         {
            source_airport:{id:3339,iata:"MEL"},
            destination_airport:{id:3361,iata:"SYD"}
            
        },
         {
            source_airport:{id:3361,iata:"SYD"},
            destination_airport:{id:3339,iata:"MEL"}
            
        },
         {
            source_airport:{id:3320,iata:"BNE"},
            destination_airport:{id:3329,iata:"ROK"}
            
        },
        ]
    const result = numberOfFlights(totalFlight);
    expect(result[0].totalFlights).toBe(3);//returns a number
})
