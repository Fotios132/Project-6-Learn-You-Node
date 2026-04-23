// use the function from mymodule to print the files in a folder
// Node.js Modules
// https://nodejs.org/api/modules.html
const mymodule = require('./mymodule');
const folder = process.argv[ 2 ];
const extension = process.argv[3 ];


mymodule(folder, extension, function (err,  files) {

    if (err) {
        console.log(err);
        return;
    }
    for (let i = 0; i < files.length; i++) {
        console.log(files[i]);
    }


    
});