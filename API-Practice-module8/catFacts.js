window.onload = async function() {
    const catFactElement = document.getElementById("catFact");
    let response = await fetch("https://catfact.ninja/fact");
    if(!response.ok){
        catFactElement.innerHTML = "coud not find"
    }else{
        let type = response.headers.get("content-type");
        if(type === "application/json"){
            let json = await response.json();
            catFactElement.innerHTML =json.fact
           
        }else {
            catFactElement.innerHTML ="did not recieve json"
        }
    }
}