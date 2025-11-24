class Game {
    constructor(id) {
        this.id = id;
        this.players = [];
        this.state = 'waiting'; // waiting, ready, running, finished
    }

    addPlayer(player) {
        this.players.push(player);
        if (this.players.length === 2) this.state = 'ready';
    }

    isFull() {
        return this.players.length >= 2;
    }
}

module.exports = Game;