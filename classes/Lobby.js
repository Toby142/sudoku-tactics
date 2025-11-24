const Game = require('./Game');

class Lobby {
    constructor() {
        this.lobbies = new Map(); // Map<lobbyId, Game>
    }

    createLobby(player) {
        const lobbyId = Math.random().toString(36).substring(2, 6);
        const game = new Game(lobbyId);
        game.addPlayer(player);
        this.lobbies.set(lobbyId, game);
        return lobbyId;
    }

    joinLobby(lobbyId, player) {
        const game = this.lobbies.get(lobbyId);
        if (!game || game.isFull()) return false;
        game.addPlayer(player);
        return true;
    }

    getLobby(lobbyId) {
        return this.lobbies.get(lobbyId);
    }
}

module.exports = Lobby;