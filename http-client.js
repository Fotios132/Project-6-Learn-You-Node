// The program gets data from a URL and prints it to the console simple
// Node.js HTTP
// https://nodejs.org/api/http.html
const http = require('http');
// get URL from command line
const url = process.argv[2];

// makes request
http.get(url, function(response) {
    // print swhen data comes
    response.on('data', function(data) {
        console.log(data.toString());


        
    });



});