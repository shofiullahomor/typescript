// array, object
// TS - tuple
let bazarList: string[] = ["eggs","milk","sugar","onion"];
bazarList.push();
let mixArr : (string | number)[] = ["eggs", 124, "banana"]; 
mixArr.push(true);
let cordinates: [number, number] = [20,30];
let couple : [string, string] = ["husband","wife"] ;
let destination: [string,string, number]=['dhaka',"chattagram", 3];

// refference type : object
const user : {
    organization: "Programming Hero";
    firstName: string;
    middleName?: string; // optional type
    lastName: string;
    isMarried: boolean;
} = {
    firstName: "shofiullah",
    middleName: "something",
    lastName: "omor",
    isMarried: true,
    organization: "Programming Hero"
}
console.log(user);