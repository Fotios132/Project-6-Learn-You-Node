// Folder that matches the extension will show the files in console
// Node.js fs
// https://nodejs.org/api/fs.html
// Node.js path
// https://nodejs.org/api/path.html
const fs = require('fs');
const path = require('path');
// get inputs
const folder = process.argv[2];
const extension = process.argv[3];

// readss folder
fs.readdir(folder, function(err, list) {
    if ( err) {
        console.log(err);
        return;
    }
    // check each file
    for (let i =0; i < list.length; i++) {
        let file = list[i];
        // print sthe extension matches te one we want
        if (path.extname(file) == "." + extension) {
            console.log(file);
        }
    }
});