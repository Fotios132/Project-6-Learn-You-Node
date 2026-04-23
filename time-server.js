// simple time server which listens to a port and return time
// Node.js net
// https://nodejs.org/api/net.html
// JavaScript Date
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date
const net = require('net');
const server = net.createServer(function(socket) {
    const d = new Date();

    let time =
        d.getFullYear() + '-' +
        String(d.getMonth() + 1).padStart(2, '0') + '-' +
        String(d.getDate()).padStart(2, '0') + ' ' +
        String(d.getHours()).padStart(2, '0') + ':' +
        String(d.getMinutes()).padStart(2, '0');

    socket.end(time + '\n' );


});

server.listen(process.argv[2]);