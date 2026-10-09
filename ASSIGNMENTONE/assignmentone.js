//const { table } = require('console');
//const fs = require('fs');
//const path = require("path");

//const fileLocation = path.join(__dirname, "NEOWISE_Dataset.json");
//const data = fs.readFileSync(fileLocation, "utf8");
const fs = require('fs');
const data = fs.readFileSync("NEOWISE_Dataset.json", "utf8");

//step 1 - loading JSON DATA inside function
const neowise = JSON.parse(data);

//STEP 2 - 

//function one - calling orbit class as argument specific NEO class
function getSpecificNeoClass(orbitClass){
    return neowise.filter(apolloclass =>apolloclass.orbit_class === orbitClass);
 
}
const testNeo = getSpecificNeoClass("Apollo");
console.table(testNeo);
console.log("m")

//function 2 retrieves data for a NEO based on one of its properties.
function findingPhaTrueQuOne(){
    const qlist = [];
    for(let index=0; index<neowise.length; index++){
        if(neowise[index].orbit_class === "Apollo" && neowise[index].pha ===true ){
            
          qlist[qlist.length] =(neowise[index].q_au_1);
          
        }
       
    }
   return qlist;
}
console.log(findingPhaTrueQuOne());
//function 3  i_deg if pha is true
function findingPhaTrueDeg(){
    const deglist = [];
    for(let index=0; index<neowise.length; index++){
        if(neowise[index].orbit_class === "Apollo" && neowise[index].pha ===true ){
            
          deglist[deglist.length] = (neowise[index].i_deg);
          
        }
       
    }
   return deglist;
}
console.log(findingPhaTrueDeg());
//testing h-mag and moid
// size checking to see hazardous
//function 3 true value check
function hmagMoidTrue(){
      return neowise.filter(neo => neo.orbit_class === "Apollo" &&
    neo.moid_au <= 0.05 && neo.h_mag <=22.0)

}

console.table(hmagMoidTrue());
//Function 4 false value checking
function hmagMoidFalse(){
    
    return neowise.filter(function(neo){
        return neo.orbit_class === "Apollo" && neo.moid_au >= 0.05 && neo.h_mag >= 22.0;
    });
}
console.table(hmagMoidFalse());


//function 6
//display certain NEO in a readable format. 
function displayCertainNeo(){
  return neowise.filter(apolloclass => apolloclass.orbit_class === "Aten");
}
console.table(displayCertainNeo());


//STEP 3 - ANALYSIS
//- calling all the dataset in table
function allNeo(){
 console.table(neowise);
}
allNeo();


//displaying neo that has ORbit class
function displayNeoByOrbit(){
   const neoByClass = neowise.filter(neopha =>neopha.orbit_class === "Apollo")
   console.table(neoByClass);
}
displayNeoByOrbit();
//maximum, minimum value of h_mag:
function displayMaxMinAverage(){
    let maximum = 0;
    let minimum = Infinity;
    let total =0;
    let count = 0; 

    
    for(let index=0; index<neowise.length; index++){
        if(neowise[index].pha === true){
            const absolutemagnitude = neowise[index].h_mag;
            //const 
            maximum = Math.max(maximum,absolutemagnitude );
            minimum = Math.min(minimum,absolutemagnitude);
            total = total+absolutemagnitude; //maths to get average
            count++ 
        }
    }
    let average = total/count;
    console.log("maximum orbits of NEOs of magnitude:", maximum);
    console.log("minimum orbits of NEOs of magnitude:", minimum);
    console.log("average orbits of NEOs of magnitude:", average);
    
    return average; //for testing pirpose using return
}
displayMaxMinAverage();

//analysing NEO

function analysisOfValues(){
    let pha = 0;
    let nonpha = 0;

    //MAX,MIN,AVG OF MOID
    let maxPhaMoid = 0;
    let minPhaMoid = Infinity;
    let totalPhamoid = 0;

    //MAX,MIN,AVG OF MOID OH H_MAG
    let maxHmag = 0;
    let minHmag = Infinity;
    let avgHmag = 0;

    //MAX,MIN,AVG OF qu_1
    let maxQuone = 0;
    let minQuone = Infinity;
    let totalQuone = 0;

    //MAX,MIN,AVG OF MOID OH qu_2
    let maxQutwo = 0;
    let minQutwo = Infinity;
    let avgQutwo = 0;

    //MAX,MIN,AVG OF MOID OH perid_yr
    let maxPerid = 0;
    let minPerid = Infinity;
    let avgPerid = 0;

    //MAX,MIN,AVG OF MOID OH i_deg
    let maxDeg = 0;
    let minDeg = Infinity;
    let avgDeg = 0;

    let maxNonPhaMoid = 0;
   let minNonPhaMoid = Infinity; //don't know the minimum value
   let totalNonPhamoid = 0;


     for(let index =0; index<neowise.length;index++){
        
    if(neowise[index].orbit_class === "Apollo"){
          if(neowise[index].pha === true){
                pha++;
                let moid = neowise[index].moid_au;
                maxPhaMoid = Math.max(maxPhaMoid, moid);
                minPhaMoid = Math.min(minPhaMoid, moid);
                totalPhamoid = totalPhamoid + moid;

                //max min avg of hmag
                let hmag =neowise[index].h_mag;
                maxHmag = Math.max(maxHmag,hmag)
                minHmag = Math.min(minHmag, hmag);
                avgHmag = avgHmag + hmag;

                //max min avg of maxQuone
                let qauOne =neowise[index].q_au_1;
                maxQuone = Math.max(maxQuone,qauOne)
                minQuone = Math.min(minQuone, qauOne);
                totalQuone = totalQuone + qauOne;

                //max min avg of qu_2
                let quTwo =neowise[index].q_au_2;
                maxQutwo = Math.max(maxQutwo,quTwo)
                minQutwo = Math.min(minQutwo, quTwo);
                avgQutwo = avgQutwo + quTwo;

                //max min avg of period
                let period =neowise[index].period_yr;
                maxPerid = Math.max(maxPerid,period)
                minPerid = Math.min(minPerid, period);
                avgPerid = avgPerid + period;

                //max min avg of i_degree
                let iDegree =neowise[index].i_deg;
                maxDeg = Math.max(maxDeg,iDegree)
                minDeg = Math.min(minDeg, iDegree);
                avgDeg = avgDeg + iDegree;
                
            
            }else{
                nonpha++;
           
                let moid = neowise[index].moid_au;
                maxNonPhaMoid = Math.max(maxNonPhaMoid,moid);
                minNonPhaMoid = Math.min(minNonPhaMoid, moid);
                totalNonPhamoid = totalNonPhamoid + moid;
                
        }

     }}
    // const apopha = neowise.filter(appha => appha.orbit_class === "Apollo" && appha.pha === true);
    // let maximum = Math.max();
    let averagePhaHmag = avgHmag / pha;
    let averagePhaMoid = totalPhamoid / pha;
    let averagePhaQuone = totalQuone / pha;
    let averageQutwo = avgQutwo / pha;
    let averagePhaPeriod = avgPerid / pha;
    let averageDeg =avgDeg / pha;
    let averageNonphaMoid = totalNonPhamoid / nonpha;
    console.table({
        MAXIMUM:{
            moid_au:maxPhaMoid,
            h_mag:maxHmag,
           q_au_1:maxQuone,
           q_au_2:maxQutwo,
           period_yr:maxPerid,
           i_deg:maxDeg
        },
        MINIMUM:{
           moid_au: minPhaMoid,
             h_mag:minHmag,
             q_au_1:minQuone,
             q_au_2:minQutwo,
             period_yr:minPerid,
             i_deg:minDeg

        },
        AVERAGE:{
           moid_au: averagePhaMoid,
             h_mag:averagePhaHmag,
             q_au_1:averagePhaQuone,
             q_au_2:averageQutwo,
             period_yr:averagePhaPeriod,
             i_deg:averageDeg

        }


    })
}
analysisOfValues();
 
//step 4
//construction
function neoOrbitClass(orbitClass){
this.orbitClass = orbitClass; // constructor for a new object
this.allNeoClasses = function(){ //car model example
    let result = [];
    let count = 0;
    for(let index=0; index<neowise.length; index++){
        if(neowise[index].orbit_class === this.orbitClass){
        result[result.length] = (neowise[index]); //pushing object to the result array
        }
    }
    return result;
}
}
//using method using new keyword followed by above function and orbit_class
const apollo = new neoOrbitClass("Apollo"); 
//console.log(apollo.allNeoClasses())
const aten = new neoOrbitClass("Aten");
//console.table(aten.allNeoClasses())
const amor = new neoOrbitClass("Amor");
const encketype = new neoOrbitClass("Encke-type Comet");
const jupiterfamily = new neoOrbitClass("Jupiter-family Comet*");
//console.log(jupiterfamily.allNeoClasses());
const halleytype = new neoOrbitClass("Halley-type Comet*");
const parabolic = new neoOrbitClass("Parabolic Comet");
//DISPLAYING FINAL ARRAY object representation
let newNeoObjectRepresentation = {
    Apollo : apollo.allNeoClasses(),
    Aten : aten.allNeoClasses(),
    Amor : amor.allNeoClasses(),
    jupitor : jupiterfamily.allNeoClasses(),
    EncketypeComet : encketype.allNeoClasses(),
    HalleyComet : halleytype.allNeoClasses(),
    ParabolicComet : parabolic.allNeoClasses()
}

//save that data as a new file, in JSON string format.
const jsonNewStringFormat = JSON.stringify(newNeoObjectRepresentation);
//console.table(jsonNewStringFormat);
let myNeowiseNewFile = fs.writeFileSync("NEOWISE_new_Dataset.json",jsonNewStringFormat);

//step 5:
module.exports = {
 testNeo,findingPhaTrueQuOne,findingPhaTrueDeg,displayMaxMinAverage
}

 


