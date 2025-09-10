// //core ,third party , custom 
// const http=require("http");
// http.createServer((req,res)=>{
//     if(req.url==="/")
//         {res.end("<h1>hello to the home page</h1><p<Welcome to the site</p>")}
//     else if (req.url==="/about")
//         {res.end("this is the about page")}
// }).listen(4800);
const age=22;
const http=require("http")
http.createServer((req,res)=>{
    res.setHeader("Content-type","text/html")
    res.write(`
        <html>
        <body>
        <h1>nida</h1>
        <h1>`+age+`</h1>what
        <h1>${new Date()}</h1>
        </body>
        </html>`);
    res.end();
}).listen(4800);