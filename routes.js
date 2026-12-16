
const fs = require('fs');

function getMessages(callback) {
    fs.readFile('message.txt', 'utf8', (err, data) => {
        callback(err ? [] : data.split('\n').filter(Boolean));
    });
}

function saveMessage(message, callback) {
    fs.readFile('message.txt', 'utf8', (err, data) => {
        const oldMessages = err ? '' : data;
        fs.writeFile('message.txt', message + '\n' + oldMessages, callback);
    });
}

module.exports = {
    getMessages,
    saveMessage
};
