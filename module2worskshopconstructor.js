function Employees(id,firstname,lastname,position,gender,age){ //creating construction
this.id  = id;    
this.firstname = firstname;
this.lastname =lastname;
this.position =position;
this.gender=gender;
this.age = age;
}

function Sales(staffId,item,price,date){
this.staffId  = staffId;
this.item = item;
this.price = price;
this.date = date;

}
function Employee (EmployeeID,Firstname,Lastname,Gender,Age,Position) {
    this.EmployeeID = EmployeeID;
this.Firstname= Firstname;
this.Lastname=Lastname;
this.Gender=Gender;
this.Age = Age;
this.Position= Position;

this.logFullName = function (){ //creating method for employee and called at the instance -
    let fullName = this.Firstname + " " + this.Lastname;
    console.log(fullName);//without calling logFullName function it does not print
}

}
let joannaBates = new Employee(30,"Joanna","Bates","Female",42,"Salesperson");//instance of employee
joannaBates.logFullName();
function Sale(StaffID,Itemsold,Priceofitem,Date){
    this.StaffID= StaffID,
this.Itemsold = Itemsold,
this.Priceofitem = Priceofitem,
this.Date = Date
}
let gamingPCSale = new Sale(30,"Gaming PC",1700,"01-11-2023"); //instance of objectusing new keyword
console.log(joannaBates.Age);
console.log(joannaBates.Firstname + " " +joannaBates.Lastname)
console.log("position: ", joannaBates.Position);
console.log(gamingPCSale.Itemsold);

function Monitor(Itemsold,Priceofitem){
    this.Itemsold = Itemsold;
    this.Priceofitem = Priceofitem;
}
const monitorSale = new Monitor("4K monitor",1000);
const sales = [gamingPCSale,monitorSale];
console.log(sales[1].Priceofitem);