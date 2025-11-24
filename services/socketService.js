const { Server } = require('socket.io');
const Player = require('../classes/Player');
const Lobby = require('../classes/Lobby');

const lobbyManager = new Lobby();

let io;

// DEBUG EXPORTS
global.debugLobbyManager = lobbyManager;
global.debugGetLobbies = () => console.log([...lobbyManager.lobbies.values()]);

function initSockets(server) {
    io = new Server(server);

    global.debugGetPlayers = () => {
        console.log("Connected clients:");
        for (const [id] of io.sockets.sockets) {
            console.log(" -", id);
        }
    };

    io.on('connection', (socket) => {
        console.log(`User connected: ${socket.id}`);

        // Debug commands
        socket.on('debug', (cmd) => {
            if (cmd === 'lobbies') {
                console.log("Lobbies:", [...lobbyManager.lobbies.values()]);
            }
            if (cmd === 'players') {
                console.log("Players:", [...io.sockets.sockets.keys()]);
            }
        });

        // Create Lobby
        socket.on('createLobby', (name, callback) => {
            const player = new Player(socket.id, name, socket.id);
            const lobbyId = lobbyManager.createLobby(player);

            socket.join(lobbyId);
            callback(lobbyId);
        });

        // Join Lobby
        socket.on('joinLobby', ({ name, lobbyId }, callback) => {
            const player = new Player(socket.id, name, socket.id);
            const success = lobbyManager.joinLobby(lobbyId, player);

            if (success) socket.join(lobbyId);
            callback(success);
        });

        // Player action
        socket.on('playerAction', ({ lobbyId, action }) => {
            socket.to(lobbyId).emit('update', {
                playerId: socket.id,
                action
            });
        });
    });
}

module.exports = { initSockets, io };
