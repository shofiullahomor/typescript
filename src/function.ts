// Function
// Arrow Function, Normal Function

function addNormal(num1: number, num2: number): number{
    return num1 + num2;
}
addNormal(2, 4);

const addArrow = (num1:number,num2: number): number => num1 + num2 ;
addArrow(4,6);
// object => function => method
const poorUser = {
    name: "shofiullah",
    balance: 0,
    addBalance(value:number){
        this.balance + value
    }
};