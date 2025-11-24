const socket = io();
let currentLobbyId = null;

window.debugLobbies = () => socket.emit('debug', 'lobbies');
window.debugPlayers = () => socket.emit('debug', 'players');


document.getElementById('createLobbyBtn').addEventListener('click', () => {
    const name = prompt('Enter your name:');
    socket.emit('createLobby', name, (lobbyId) => {
    currentLobbyId = lobbyId;
    console.log('Lobby created:', lobbyId);
    });
});

document.getElementById('joinLobbyBtn').addEventListener('click', () => {
    const name = prompt('Enter your name:');
    const lobbyId = prompt('Enter lobby ID:');
    socket.emit('joinLobby', { name, lobbyId }, (success) => {
    if (success) {
        currentLobbyId = lobbyId;
        console.log('Joined lobby:', lobbyId);
    } else {
        console.log('Failed to join lobby');
    }
    });
});

document.getElementById('actionBtn').addEventListener('click', () => {
    if (!currentLobbyId) return console.log("You're not in a lobby!");
    socket.emit('playerAction', { lobbyId: currentLobbyId, action: 'pressed button' });
});

// Receive updates
socket.on('update', (data) => {
    console.log('Other player did:', data);
});