// Find the maximum of 3 numbers
// let n = 34;
// let m = 45;
// let o = 46;

// if (n >= m && n >= o) {
//     console.log(n, "is the greatest");
// }
// else if (m >= n && m >= o) {
//     console.log(m, "is the greatest");
// }
// else {
//     console.log(o, "is the greatest");
// }
// another solution 
// function maxofthree(a,b,c){
//     let max;

//     debugger
//     if(a>=b && a>=c){
//         max=a
//     }else if(b>=a && b>=c){
//       max = b
//     }else{
//         max=c
//     }
//     return max
// }

// console.log(maxofthree(700,900,70))

// Math.max se bhii value ka max nikall sakte hian bhai 
// console.log(Math.max(4,5,67))

// Question number 2 now check if number is positive negative or zero..


// function check(a){
// if(a>0){
//     console.log(a,"number is positive")
// }else if(a<0){
//     console.log(a,"number is negative")
// }else{
//     console.log(a,"number is 0 ")
// }
// return a**2
// }
// console.log(check(0))

// another type of solution 

// function check2(a=0){
//     if(a>0){
//         return 'positive'
//     }else if(a<0){
//         return 'negative'
//     }
//     return "it is zero"
// }
// console.log(check2(0))

// note: yha hme ye sikhne ko mila hai ki function main kitne bhii return ho sakte hian lekin 1 ke chalne ke badd dursa nhii chalta hai bhai.


// Question number 3 
// function calculateElectricityBill(units) {
//     let bill = 0;
//     if (units <= 100) {
//         bill = units * 5;
//     }
//     else if (units <= 200) {
//         bill = (100 * 5) + ((units - 100) * 7);
//     }
//     else if (units <= 300) {
//         bill = (100 * 5) + (100 * 7) + ((units - 200) * 10);
//     }
//     else {
//         bill = (100 * 5) + (100 * 7) + (100 * 10) + ((units - 300) * 12);
//     }
//     return bill;
// }
// Function call
// let totalBill = calculateElectricityBill(88);
// console.log("Total Electricity Bill: ₹" + totalBill);

// function billbnana(a){
//     let bill = 0 ; 
//     if (a<=100){
//         bill = (a*5)
//     }else if(a<=200){
//         bill = (100*5)+ ((a-100)*7);
//     }else if(a<=300){
//         (100*5)+ (100*7)+ ((a-200)*10);
//     }else if(a>300){
//          (100*5)+ (100*7)+(100*10)+ ((a-300)*12)
//     }
//     return bill
// }
// let totalBill = console.log("Total electric bill",billbnana(88))

// check if a character is vovel or consonent


// function check(character) {
//     let a = ["a", "e", "i", "o", "u"];

//     if (a.includes(character)) {
//         console.log("It is vowel");
//     } else {
//         console.log("It is consonant");
//     }
// }

// check("a");
//  ye hai mera method broo ki letters vowel hain ya phir nhii hai 


function check(character = "") {
    let allcharacter =  character.toLowerCase();
    let a = ["a", "e", "i", "o", "u"];
    if (a.includes(allcharacter)) {
        return "it is vowel"
    }
    return "it is consonent"

}
console.log(check("G"))
// isme 1 problem hai ki agar number diye too phir consonent hi btane lagta hai bhai ! too usko regx se solve kiya jayega bhai too dekh lena kaise solve krna hai 

// another question 
// leap year 
function checkLeapYear(year) {

    if (year % 400 === 0) {
        console.log("Leap Year");
    }
    else if (year % 100 === 0) {
        console.log("Not a Leap Year");
    }
    else if (year % 4 === 0) {
        console.log("Leap Year");
    }
    else {
        console.log("Not a Leap Year");
    }
    return year

}

console.log(checkLeapYear(2028));



// today homework 
// check if a character is uppercase, lowercase, digit , or special character .
// check triangle type using sides and angle 
