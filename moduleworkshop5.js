const employees = JSON.parse(`[{
"id":1,
"firstName":"John",
"lastName":"Smith",
"gender":"Male",
"age":23,
"position":"Manager"
},
{
"id":2,
"firstName":"Mary",
"lastName":"Sue",
"gender":"Female",
"age":32,
"position":"Salesperson"
},
{
"id":3,
"firstName":"Fred",
"lastName":"Jones",
"gender":"Non-Binary",
"age":54,
"position":"Salesperson"
},
{
"id":4,
"firstName":"Jane",
"lastName":"Doe",
"gender":"Female",
"age":41,
"position":"Accountant"
},
{
"id":5,
"firstName":"Joe",
"lastName":"Bloggs",
"gender":"Male",
"age":65,
"position":"IT Administrator"
}]`);

const sales =JSON.parse(`[{
"staffId":1,
"item":"Wi-Fi Adapter",
"price":40.00,
"date":"01-09-2022"
},
{
"staffId":1,
"item":"Wi-Fi Adapter",
"price":40.00,
"date":"03-09-2022"
},
{
"staffId":1,
"item":"USB Cable",
"price":5.00,
"date":"03-09-2022"
},
{
"staffId":1,
"item":"Thermal Paste",
"price":7.50,
"date":"05-09-2022"
},
{
"staffId":1,
"item":"Wi-Fi Adapater",
"price":40.00,
"date":"07-09-2022"
},
{
"staffId":2,
"item":"USB Stick",
"price":10.99,
"date":"06-09-2022"
},
{
"staffId":3,
"item":"Pre-built PC",
"price":1999.95,
"date":"02-09-2022"
},
{
"staffId":3,
"item":"USB Cable",
"price":5.00,
"date":"02-09-2022"
},
{
"staffId":3,
"item":"HDMI Cable",
"price":15.45,
"date":"02-09-2022"
}]`);
const missingPrice =JSON.parse(`[ {"staffId":1,"item":"Wi-Fi Adapter","price":40.00,"date":"01-09-2022"}, 
{"staffId":1,"item":"Wi-Fi Adapter","price":40.00,"date":"03-09-2022"},
{"staffId":2,"item":"Headphones", "date":"05-09-2022"},
{"staffId":3,"item":"Monitor","price":300.00,"date":"07-09-2022"} ]`)
//forEach
employees.forEach(employe => {
    console.log(`${employe.firstName},${employe.lastName} - age: ${employe.age}`)
});
sales.forEach(sale =>{
    console.log(sale.item);
})
//map method to change the existing array
const newEmplyeRecord = employees.map(employe =>{
return {
    id:employe.id,
    fullName:`${employe.firstName},${employe.lastName}`,
    gender:employe.gender,
    position:employe.position,
    location:"Australia"
}
})
console.log(newEmplyeRecord);
function calculateTotalSales(missingPrice){
    let itemSold =0;
    try{
      missingPrice.forEach(sale=>{
        if(sale.price === undefined){
            throw new Error(`missing price property for the  ${sale.item}`)
        }
    itemSold +=sale.price
});
return itemSold;
    }catch(error){
console.log(error.message);
return 0;
    }

}
console.log(calculateTotalSales(missingPrice))
module.exports = calculateTotalSales;