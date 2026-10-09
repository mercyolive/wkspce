const parseThenSquare = require("./jestexample");

test('input of 10,output of 100',()=>{
expect(parseThenSquare("10")).toBe(100);
});
