const fs = require('fs');
const path = require('path');

const deleteFile = (filePath) => {
    const filename = path.posix.basename(filePath.replace(/\\/g, '/'));
    const imagePath = path.join(__dirname, '..', 'images', filename);
    fs.unlink(imagePath, (err) => {
        if (err) {
            throw (err);
        }
    });
}

exports.deleteFile = deleteFile;