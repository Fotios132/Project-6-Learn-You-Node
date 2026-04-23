// JSOn api server thjat returns time in json format and info
// Node.js HTTP
// https://nodejs.org/api/http.html
// Node.js URL
// https://nodejs.org/api/url.html
// JavaScript Date
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date
const http = require('http');
const url = require('url');

http.createServer(function(req, res) {
    let u = url.parse(req.url, true);
    let d = new Date(u.query.iso);

    res.writeHead(200, { 'Content-Type': 'application/json' });
// if path is right return hours, minutes, and seconds
    if (u.pathname === '/api/parsetime') {
        res.end(JSON.stringify({
            hour: d.getHours(),
            minute: d.getMinutes(),
            second: d.getSeconds()
        }));
    } 
    //if path is right return unix time
    else if (u.pathname === '/api/unixtime') {
        res.end(JSON.stringify({
            unixtime: d.getTime()
        }));
    }

}).listen(process.argv[2]); // listen 