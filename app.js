const fs = require('fs');
const http = require('http');

//create a server

const myServer = http.createServer((req,res)=>{
    console.log(req)
    res.end("This is my server response")
})

//listen to the server

myServer.listen(6000, ()=>{
    console.log("Server is running on port 6000")
})