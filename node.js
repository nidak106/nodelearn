// function fruit(item){
//     console.log("fruit name is "+item)
// }
// fruit("apple");
//in order to import a module you use require and in doube or single some modoules are alerady in your computer called internal modules opem,internal
// there is server side scripting language and client side scripting language
// server side one  cant be connected to the data base it runs on the server liek php and java 
//node js make the js to run on the server directly 
// json is the format supported by every programming language 
//business logic layer , api , database 
var fs=require("fs");
fs.writeFileSync("nidakhan.txt","hi!! i am nida khan nice to meet you ");
var os=require("os")
console.log(os.platform());
console.log(os.hostname());
console.log(os.cpus());
console.log(process.cwd())
console.log(process.pid)