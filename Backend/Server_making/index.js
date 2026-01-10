let http = require('http'); // Import the HTTP module

let server=http.createServer((req,res)=>{
    res.end("Welcome to ws")
})

server.listen("8000") //http://localhost:8000
