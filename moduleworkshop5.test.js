const {calculateTotalSales} = require("./moduleworkshop5");

test('checkin missingprice',()=>{
    const result = calculateTotalSales(missingPrice)
expect(result).toBe(0)
}

)