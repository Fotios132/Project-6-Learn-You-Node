// Adds numbers from command line using process.argv and process.argv stores anything after node and file names
// Node.js Process
// https://nodejs.org/api/process.html
let sum = 0;
for (let i =2; i < process.argv.length;i++) {
    sum += Number(process.argv[ i  ]);
}
console.log(sum);