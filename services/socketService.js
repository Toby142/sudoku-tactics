const { Server, Socket } = require('socket.io');
const Player = require('../classes/Player');
const Lobby = require('../classes/Lobby');

const lobbyManager = new Lobby();

let io;

function initSockets(server) {
    io = new Server(server);

    io.on('connection', (Socket) => {
        console.log(`User connected: ${Socket.id}`);

        Socket.on('createLobby', (name, callback) => {
            const player = new Player(Socket.id, name, Socket.id);
            const lobbyId = lobbyManager.createLobby(player);
            Socket.join(lobbyId);
            callback(lobbyId);
        });

        Socket.on('joinLobby',({ name, lobbyId}, callback) => {
            const player = new Player(Socket.id, name, Socket.id);
            const success = lobbyManager.joinLobby(lobbyId, player);
            if (success) Socket.join(lobbyId);
            callback(success);
        });

        Socket.on('playerAction', ({ lobbyId, action }) => {
            Socket.to(lobbyId).emit('update', { playerId: Socket.id, action });
        });
    });
}

module.exports = { initSockets, io };