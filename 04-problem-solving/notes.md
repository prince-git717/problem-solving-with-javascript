Array.from() ka syntax
Ismein do important parameters hain:
- arrayLike: Jis data se array banana hai.
- mapFunction: Har element ko kis tarah generate ya transform karna hai.

Ab mapFunction samjho
Array.from() ka second parameter ek callback function leta hai.


----------------------------
`Array.from()` JavaScript ka ek built-in method hai, jiska use kisi iterable ya array-like object se ek new array create karne ke liye hota hai. Iske andar do parameters hote hain: pehla `arrayLike`, jo batata hai ki kis data ya length se array create karni hai, aur doosra `mapFunction`, jo optional callback function hota hai aur har element ki value generate ya modify karta hai. Callback function ke andar `value` current element ki actual value provide karta hai, jabki `index` current element ka position batata hai, jo 0 se start hota hai. JavaScript automatically har element ke liye callback function execute karta hai. Callback ke andar `return` ka use karke decide karte hain ki new array mein kaunsi value store hogi. Agar `return index + 1` likhte hain, toh array `[1, 2, 3, 4, 5]` generate hogi. ❤️