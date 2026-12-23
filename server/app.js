// app.js

// Server Startup Instructions:
// 1. Install dependencies: npm install
// 2. Start the server: node app.js
//
// Client Connection Instructions:
// 1. Connect to the server from the client-side using [Gamerville -> npm run start]

// Very basic
const User = require('./functions/user');
const Game = require('./functions/game');
const MonopolyDeal = require('./functions/monoDeal')
const express = require('express');
const app = express();
const http = require('http').Server(app);
const io = require('socket.io')(http, {
  cors: {
    origin: "http://localhost:4200", // or your frontend URL
    methods: ["GET", "POST"]
  }
});
const cors = require('cors');
const portNum = 3000;

app.use(cors());
app.use(express.json());

const connectedPlayers = new Map();
const knownPlayerIDs = new Set(['0000']);

function isPlayerExisting(playerID) {
  return typeof playerID === 'string' && playerID !== '0000' && knownPlayerIDs.has(playerID);
}


//TODO: make enum
io.on('connection', (socket) => {
  socket.on('handshake', (playerID) => {
    console.log('handshake received from client with playerID:', playerID);
    const acceptedPlayerID = isPlayerExisting(playerID) ? playerID : User.generateID();

    if (!isPlayerExisting(playerID)) {
      knownPlayerIDs.add(acceptedPlayerID);
      connectedPlayers.set(socket.id, acceptedPlayerID);
    }

    socket.emit('generate', acceptedPlayerID);
    console.log('--returned playerID:', acceptedPlayerID);
    console.log('DEBUG: Current connected players map:', Array.from(connectedPlayers.entries()));
  });

  socket.on('initTestGame', (playerIDs) => {
    console.log('DEBUG: initTestGame called with playerIDs:', playerIDs);

    console.log('DEBUG: Current connected players map:', Array.from(connectedPlayers.entries()));
    
    if (isPlayerExisting(playerIDs[0]) && Game.isGameExisting(playerIDs))
      socket.emit('gameData', Array.from(Game.resumeExistingGame(playerIDs).entries()).map(([id, hand]) => ({ id, hand })));
    else
      socket.emit('gameData', Array.from(Game.newTestGame(playerIDs).entries()).map(([id, hand]) => ({ id, hand })));
  });

   socket.on('initMonoDealGame', (playerIDs) => {
    console.log('DEBUG: initMonoDealGame called with playerIDs:', playerIDs);
    const gamedata = Array.from(MonopolyDeal.newTestGame(playerIDs).entries()).map(([id, hand]) => ({ id, hand }))
    
    socket.emit('gameData', gamedata)
  });
  socket.on('resumeMonoDealGame', (playerIDs) => {
    console.log('DEBUG: initMonoDealGame called with playerIDs:', playerIDs);
    const gamedata = Array.from(MonopolyDeal.resumeExistingGame(playerIDs).entries()).map(([id, hand]) => ({ id, hand }))
    
    socket.emit('gameData', gamedata)
  });

  // Universal Draw Card Call
  // socket.on('drawCard', (playerID) => {
  //   const gameData = Game.drawCard(playerID);
  //   socket.emit('gameData', gameData);
  // });

  socket.on('getCurrentPlayer', () => {
    const currentPlayer = Game.getCurrentPlayer();
    socket.emit('currentPlayer', currentPlayer);
  });

  socket.on('disconnect', () => {
      console.log('client disconnected');
      // connectedPlayers.delete(socket.id);
    });
});


http.listen(portNum, () => {
  console.log(`Server is active baby! Port is ${portNum}`)
})


