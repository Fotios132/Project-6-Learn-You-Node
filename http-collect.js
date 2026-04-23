// So the program gets its data from the url and 
// prints the chunks of data
// Node.js HTTP
// https://nodejs.org/api/http.html
const http = require('http');
const url = process.argv[2];
http.get(url, function(response) {

    let fullData = "";

    // collects data
    response.on('data', function(chunk) {
        fullData += chunk;
    });

    // when done prints the length and data 
    response.on('end', function() {
        console.log(fullData.length);
        console.log(fullData);
    });

});