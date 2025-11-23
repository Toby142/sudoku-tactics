const express = require('express');
const http = require('http');
const path = require('path');
const { initSockets } = require('./services/socketService.js'); // socket.io logica in service

const app = express();
const server = http.createServer(app);

const PORT  = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

// Basis route maar is niet nodig want we hebben al een index.html in public
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

initSockets(server); // socket.io initialisatie