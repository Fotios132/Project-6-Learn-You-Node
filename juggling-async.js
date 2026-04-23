// get data from 3 URLs and print in order
// Node.js HTTP
// https://nodejs.org/api/http.html
const http = require('http');
let results = [];
let done = 0;

function get(i) {
    http.get(process.argv[2 + i], function(res) {

        let data = "";

        res.on('data', function(chunk) {
            data += chunk;
        });
        res.on('end', function() {
            results[i] = data;
            done++;


            if (done === 3) {
                console.log(results[0]);
                console.log(results[1]);
                console.log(results[2]);
            }


        });
    });
}


// Runs 3 times to get the urls
get(0);
get(1);
get(2);