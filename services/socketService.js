const { Server } = require('socket.io');

let io;

function initSockets(server) {
    io = new Server(server);

    io.on('connection', (socket) => {
        console.log('Client connected:', socket.id);

        // socket.on gebeuren hier
    });
}

module.exports = { initSockets, io };