// Sets the text to regular style.
window.onload = function (){
function setTextRegular() {
    const text = document.getElementById("changingText");
    text.setAttribute("style", "font-style: normal; font-weight: normal");
}

document.getElementById("regularButton").addEventListener("click",setTextRegular);
document.getElementById("italicButton").addEventListener("click",setTextItalic)

// Sets the text to italic style.
function setTextItalic() {
    const text = document.getElementById("changingText");
    text.setAttribute("style", "font-style: italic; font-weight: normal");
}
document.getElementById("boldButton").addEventListener("click",setTextBold)
// Sets the text to bold style.
function setTextBold() {
    const text = document.getElementById("changingText");
    text.setAttribute("style", "font-style: normal; font-weight: bold");
}

// Sets the background colour.
function setBackgroundColour(colour) {
    document.body.setAttribute("style", `background-color:${colour}`);
}
document.getElementById("colourSelect").addEventListener("change",function(event){
    const colour = event.target.value;
    setBackgroundColour(colour)
});
function enableButton(){
document.getElementById("colourSelect").disabled = false
document.getElementById("enableButton").disabled = true
document.getElementById("disableButton").disabled = false
}
function disableButton(){
  document.getElementById("colourSelect").disabled = true
document.getElementById("enableButton").disabled = false
document.getElementById("disableButton").disabled = true  
}
document.getElementById("enableButton").addEventListener("click",enableButton);
document.getElementById("disableButton").addEventListener("click",disableButton)
// function getIdea(){
//     fetch("https://bored.api.lewagon.com/").then(function(response){
//         return response.json();
//     }).then(function(data){
//      document.getElementById(ideaDiv).textContent =data.activity;
//     })
// }
//     document.getElementById("ideaButton").addEventListener("click",getIdea)
//modifying above fetch using async/wait
async function getIdea(){
    try{
         const response = await fetch("https://bored.api.lewagon.com/");
    const data =await response.json();
    document.getElementById("ideaButton").textContent = data.activity;
    }catch (error){
console.error("error fetching activity:", error);
document.getElementById("ideaButton").textContent = "oops something is wrong"
}
   
} 
document.getElementById("ideaButton").addEventListener("click",getIdea)
}

//adding event listeners