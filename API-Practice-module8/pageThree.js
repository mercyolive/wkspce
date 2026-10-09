window.onload = function(){
    sessionStorage.setItem("secondKey","Good bye");
    localStorage.setItem("thirdKey","good mornung")
    const secondKey = sessionStorage.getItem("secondKey");
     const thirdKey = localStorage.getItem("thirdKey");
    document.getElementById("secondKeyValue").innerHTML = secondKey === null ? "nothing" : secondKey;
    document.getElementById("thirdKeyValue").innerHTML = thirdKey === null ? "nothing" : thirdKey;
}