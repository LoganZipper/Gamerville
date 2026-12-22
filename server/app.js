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
const MonopolyDeal = require('./functions/monoDeal');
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

const users = new Map();


//TODO: make enum
io.on('connection', (socket) => {
  // Handshake + Id Assignment
  socket.on('init', (UID) => {
    if(!Game.getPlayerExists(UID))
      socket.emit('generate', User.generateID());
    else
      socket.emit('generate', UID);
  })
  
  //TODO: Modify this function or create another 
  //      to allow resending cards from game-in-progress
  //        -> Refresh page
  socket.on('initTestGame', (playerIDs) => {
    // socket.emit('gameData', Game.newTestGame(playerIDs));
    playerIDs = playerIDs.sort();
    users.set(socket.id, playerIDs);
    socket.emit('gameData', Array.from(Game.newTestGame(playerIDs).entries()).map(([id, hand]) => ({ id, hand })));
  });

  socket.on('resumeTestGame', (playerIDs) => {
    // socket.emit('gameData', Game.newTestGame(playerIDs));
    // users.set(socket.id, playerIDs);
    playerIDs = playerIDs.sort();
    socket.emit('gameData', Array.from(Game.resumeTestGame(playerIDs).entries()).map(([id, hand]) => ({ id, hand })));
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

  socket.on('getCurrentPlayer', (playerIDs) => {
    const currentPlayer = Game.getCurrentPlayer();
    socket.emit('currentPlayer', currentPlayer);
  });

  socket.on('disconnect', () => {
    console.log('client disconnected');
    users.delete(socket.id);
  });
});


http.listen(portNum, () => {
  console.log(`Server is active baby! Port is ${portNum}`)
})


