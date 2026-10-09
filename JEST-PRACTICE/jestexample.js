const testVale = "10";
function parseThenSquare(input){
    let num = Number.parseInt(input);
   // console.log(num);
    if(!Number.isNaN(num)){
        return num * num;
    }else{
        return null;
    }
}
parseThenSquare(testVale);
module.exports = parseThenSquare;
