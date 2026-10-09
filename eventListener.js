 window.onload = function(){
 document.getElementById("button").addEventListener("click",buttonEvent)
   const square = document.getElementById("square");
    square.addEventListener("click",function(event){
        square.innerHTML = `you clicked at ${event.offsetX},${event.offsetY}`
    })    
 }
function buttonEvent(){
    
    const counter = document.getElementById("counter");
    currentNum = Number.parseInt(counter.innerHTML);
    counter.innerHTML=`${++currentNum}`;
    if(currentNum === 5){
        document.getElementById("button").removeEventListener("click",buttonEvent);

    }
};


    
    


