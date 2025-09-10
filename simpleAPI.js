const users=[
    {name:"nida",age:22,email:"nida@gmail.com"},
    {name:"usman",age:22,email:"usman@gmail.com"},
    {name:"salwa",age:22,email:"salwa@gmail.com"},
]
const serverapi=require("http")
const response=serverapi.createServer((req,res)=>{
    res.setHeader("Content-Type","application/json");
    res.write(JSON.stringify(users));
    res.end();
})
response.listen(6100);