//  ? : ternary operator: decision making
// ?? : nullish coalescing operator
// ?. optional chaining

const userAge = 21
const biyerJonnoEligible = (age: number)=>{

    // if(age>=21){
    //     console.log('You are eligible');
    // }else{
    //     console.log('You are not eligible')
    // }
    const result = age >= 21 ? 'You are eligible': 'You are not eligible'
    console.log(result);
}
biyerJonnoEligible(21);

const userTheme = 'Green Theme';
const selectedTheme = userTheme ?? 'LightTheme'

console.log(selectedTheme)
const isAuthenticated = "";
const resultwithTernary = isAuthenticated ?isAuthenticated : 'You are geust';
const resultWithNulish = isAuthenticated ?? 'You are geust';
console.log({resultwithTernary}, {resultWithNulish})
//  optional chaining
const user: {
    address: {
        city: string;
        town: string;
        postalCode?: string;
    };
} = {
    address: {
        city: 'Dhaka',
        town: "Banani",

    },
};
const postalCode = user?.address?.postalCode
console.log(postalCode);