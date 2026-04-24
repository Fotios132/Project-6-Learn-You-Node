
// Node.js HTTP
// https://nodejs.org/api/http.html

// This program was designed to  get the URLs data and print it
const http = require('http');
// get URL from command line
const url = process.argv[2];
// Will send a GEY request to the URL and print
http.get(url, function(response) {

    // To get readable text instead of buffers we need to encode
    response.setEncoding('utf8');
    // data is printed as its received
    response.on('data', function(data) {
        console.log(data);
    });




}).on('error', function(err) {
    // Error handling to prevent program from crashing and from bad URLs
    console.error('Error:', err.message);



});