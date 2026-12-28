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
function calculateElectricityBill(units) {
    let bill = 0;

    if (units <= 100) {
        bill = units * 5;
    }
    else if (units <= 200) {
        bill = (100 * 5) + ((units - 100) * 7);
    }
    else if (units <= 300) {
        bill = (100 * 5) + (100 * 7) + ((units - 200) * 10);
    }
    else {
        bill = (100 * 5) + (100 * 7) + (100 * 10) + ((units - 300) * 12);
    }

    return bill;
}

// Function call
let totalBill = calculateElectricityBill(2050);

console.log("Total Electricity Bill: ₹" + totalBill);