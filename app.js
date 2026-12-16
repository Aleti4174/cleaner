
const http = require('http');
const { getMessages, saveMessage } = require('./routes');

const server = http.createServer((req, res) => {

    if (req.url === '/' && req.method === 'GET') {

        getMessages(messages => {
            res.writeHead(200, { 'Content-Type': 'text/html' });

            res.end(`
                <h2>Messages</h2>
                ${messages.map(msg => `<p>${msg}</p>`).join('')}

                <form action="/submit" method="POST">
                    <input name="message" required>
                    <button>Submit</button>
                </form>
            `);
        });

    } else if (req.url === '/submit' && req.method === 'POST') {

        let body = '';

        req.on('data', chunk => body += chunk);

        req.on('end', () => {
            const message = new URLSearchParams(body).get('message') || '';

            saveMessage(message, err => {
                if (err) {
                    res.writeHead(500);
                    return res.end('Error saving message');
                }

                res.writeHead(302, { Location: '/' });
                res.end();
            });
        });

    } else {
        res.writeHead(404);
        res.end('Page Not Found');
    }

});

server.listen(3000, () => {
    console.log('Server running on port 3000');
});
