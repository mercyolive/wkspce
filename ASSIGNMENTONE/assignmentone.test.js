
const { testNeo,findingPhaTrueQuOne,findingPhaTrueDeg,displayMaxMinAverage } = require('../ASSIGNMENTONE/assignmentone');
describe('testing the certainNeo function', () => {

 //testcase 1
 it('gets neo by index', () => {
        expect(testNeo[0].orbit_class).toBe("Apollo");
    });
 it('gets neo by index', () => {
    const res = findingPhaTrueQuOne(0.84)
        expect(res[0]).toBe(0.84);
    });
 it('retriving first index of i_degree', () => {
    const res = findingPhaTrueDeg(9.65)
        expect(res[0]).toBe(9.65);
    });
     it('getting average value of magnitude', () => {
    const res = displayMaxMinAverage(21.9)
        expect(res).toBe(21.9);
    });
  
});


//describe('testing the certainNeo function', () => {
    //test case 1

    // it('add two positive numbers', () => {
    //     const result = neo(2,3);
    //     expect(result).toBe(5);
    // }

    // )
   
     //it('gets neo by index', () => {
        
       // const { getSpecificNeoClass } = require('../ASSIGNMENTONE/assignmentone');
       //let res = getSpecificNeoClass(true);
        //expect(testNeo[0].pha).toBe(true);
    //});
    
//})