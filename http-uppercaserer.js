// make POST text uppercase and then send sit back
// Node.js HTTP
// https://nodejs.org/api/http.html
// through2-map
// https://www.npmjs.com/package/through2-map
const http = require('http');
//npm install through2-map
const map = require('through2-map');

http.createServer(function(req, res) {
    if (req.method === 'POST') {
        req.pipe(map(chunk => chunk.toString().toUpperCase())).pipe(res);
    }



}).listen(process.argv[2 ]);