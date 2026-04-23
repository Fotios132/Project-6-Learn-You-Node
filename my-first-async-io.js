// Node.js fs
// https://nodejs.org/api/fs.html
// The program counts the number of lines in a file to print the results
const fs = require('fs' );
// get file name from command line just like the rpevius assigment
const file = process.argv[2];
// read the file
fs.readFile(file, 'utf8', function(err, data) {

    // error handling 
    if (err) {
        console.log(err);
        return;
    }
    // split into lines and count
    let lines = data.split('\n').length - 1;

    // print result
    console.log(lines);
});