// this function reads folder and returns matching files
// Node.js Modules
// https://nodejs.org/api/modules.html
// Node.js fs
// https://nodejs.org/api/fs.html
const fs = require('fs');
const path = require('path');

module.exports = function (folder, extension, callback) {
    fs.readdir(folder, function (err, list) {

        if (err) {
            return callback(err);
        }
        let result = [];

        for (let i = 0; i < list.length; i++) {
            if (path.extname(list[i]) == "." + extension) {
                result.push(list[i]);
            }
        }
        callback(null, result);
    });
};