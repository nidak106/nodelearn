// var a=10;
// if (true){
// let b=90;
// console.log(b);
// console.log(a);
// }
// function item(fruit){
//     console.log(fruit);
// }
// console.log("banana")
// var a =0;
// while(a<10){
//     a++;
//      console.log(a);
// }
const hi=require('./hi')
console.log(hi)
let users=["nida","salar","ivan"]
for(var a=0;a<users.length;a++){
    console.log(users[a])
}
let user={name:"nida",age:22,weight:47}
for(let key in user){
    console.log(`${key}:${user[key]}`)
}