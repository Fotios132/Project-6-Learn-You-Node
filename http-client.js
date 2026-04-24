// The program gets data from a URL and prints it to the console simple
// Node.js HTTP
// https://nodejs.org/api/http.html

// A program designed to get data from URL and print it   
// First we import the built-in HTTP from Node.js to make then request
const http = require('http');
// We then get the url from command line arguemnts
const url = process.argv[2];
// Send a GET request to the provided URL
http.get(url, function(response) {

    // We then need to set the encoding of the response or we get a buffer
    response.setEncoding('utf8');
    // When data is received, print it to console
    response.on('data', function(data) {
        console.log(data);
    });
    // Once data is received we  basicly just need to know the response
    response.on('end', function() {
        console.log('Response finished');
    });
}).on('error', function(err) {
    // For safety we will use error handling to catch errors like invalid url
    console.error('Error:', err.message);



});