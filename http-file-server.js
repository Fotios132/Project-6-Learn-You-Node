// server that sends the file to client that requested 
// Node.js HTTP
// https://nodejs.org/api/http.html
// Node.js fs
// https://nodejs.org/api/fs.html
const http = require('http');
const fs = require('fs');
const port = process.argv[2];
const file = process.argv[3];
const server = http.createServer(function(req,res) {
    // read file and send it to client
    fs.createReadStream(file).pipe(res);



});

server.listen(port);