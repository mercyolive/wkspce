function createGreeting(name){
   let greeting = "Hi! It's great to meet you, ";
  
return greeting + name;
}
let name = "Tim"
const message = createGreeting(name);

console.log(message);