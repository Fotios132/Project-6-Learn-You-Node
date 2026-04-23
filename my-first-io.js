// This program counts the numbe rof lines in a file then prints
// Node.js fs
// https://nodejs.org/api/fs.html
// fs read files
const fs = require('fs');
//from command line youll ge tthe file name
const fileName = process.argv[2];
// Read the file as text
const data = fs.readFileSync(fileName, 'utf8');
// counts the numbe rof line sand splits them 
const lineCount = data.split('\n').length - 1;
// print 
console.log(lineCount);