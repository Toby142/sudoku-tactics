class Player {
    constructor(id, name, socketId) {
        this.id = id;
        this.name = name;
        this.socketId = socketId;
        this.board = null; // later kopie van masterboard
    }
}

module.exports = Player;