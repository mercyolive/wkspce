import fetch from "node-fetch";
fetch("https://www.w3.org/TR/PNG/iso_8859-1.txt")
    .then(function (response) { return response.text(); })
    .then(function (data) { console.log(data); })
    .catch(function(error
    ){
        console.error(`${error.message}`);
        
    });
    const promise = new Promise(function(resolve,reject){
  try{
    let name = "mercy";
    resolve(name)
  }catch (error){
reject(error)
  }
    })