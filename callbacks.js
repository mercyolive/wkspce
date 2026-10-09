const fs = require("fs");
let file;
fs.readFile("callbacks.txt",function(err, data){
file =data;
console.log(file.toString());
})
