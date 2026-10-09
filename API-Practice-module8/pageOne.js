window.onload = function(){
    const firstKey = sessionStorage.getItem("firstKeyValue");
    const secondKey = sessionStorage.getItem("secondKeyValue");
    const thirdKey = localStorage.getItem("thirdKeyValue");
document.getElementById("firstKeyValue").innerHTML = firstKey === null ? "nothing" : firstKey
document.getElementById("secongKeyValue").innerHTML = secondKey === null ? "nothing" : firstKey
document.getElementById("thirdKeyValue").innerHTML = thirdKey === null ? "nothing" : thirdKey
}
//notes: difference between session storage and local storage by closing our browser and reopening it. Do so now and see what happens.