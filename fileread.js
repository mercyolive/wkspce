const { error } = require('console');
const fs = require('fs');
const Stream = require('stream');
//readFileSync
// let text = fs.readFileSync("API-Practice-module8/stream-module7.text", "utf8");
// console.log(text);

//using readfile for larger files
// fs.readFile("API-Practice-module8/stream-module7.text", "utf8",function (err,text){
//     if(err){
//         console.log(err.message);
//     }else{
// console.log(text);
//     }
// })

//using stream
// let stream = fs.createReadStream("API-Practice-module8/stream-module7.text","utf8")
// stream.on("readable",function(){
// let chunk = stream.read(100);
// console.log(`current chunk: ${chunk}`);
// });
// stream.on("end",function(){
//     stream.close() //The end event is triggered when there is no more data to read, and we close the stream at that time. 
// });
// stream.on("error",function(error){
//     console.log(error.message);
// })

//To use a flowing mode, we instead use a listener on the "data" event. This is triggered when any data is read by the stream, and also tells the stream to start sending data.
// let stream = fs.createReadStream("API-Practice-module8/stream-module7.text","utf8");
// stream.on("data",function(chunk){
//     console.log(`${chunk}`)
// });
// stream.on("end", function() { stream.close(); });
// stream.on("error", function(error) { console.log(error.message);
// stream.close(); });

//WRITING FILES
const contents = "The ocean (also the sea or the world ocean) is the body of salt water that covers approximately 70.8% of the surface of Earth and contains 97% of Earth's water."
//fs.writeFileSync("ocean.text",contents)

//for largerfile

// fs.writeFile("ocean.text",contents,function(err){
// if(err){
//     console.log(err.message)
// }
// })

//using stream

// fs.createWriteStream("ocean.text");
// stream.write(contents);
// stream.end("/end");

// appendFile and appendFileSync
// difference is if the file already exists, they will write the data to the end of that file. If the file does not exist yet, they will still create it.
let firstline = "The quick brown fox...";
let secondLine = "\n...jumps over the lazy dog.";
fs.appendFileSync("jump.text",firstline);
fs.appendFile("jump.text",secondLine,function(error){
if(error){
    console.log(error.message);}
})