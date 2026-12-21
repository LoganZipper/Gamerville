
const { prepareNewSimpleGame } = require('./deck.js');
const { HandContainer } = require('../duffle.js');

const IDs = ['TEST'];
const mappedHands = new Map();
var currentPlayerIndex = 0;

newTestGame = function(playerIDs) {
    const casinoDeal = prepareNewSimpleGame(playerIDs);
    IDs.length = 0;
    IDs.push(...playerIDs);
    playerIDs.forEach(id => {
        mappedHands.set(id, casinoDeal.pop() || new HandContainer());
    });
    return mappedHands;
}

resumeTestGame = function(playerIDs) {
    playerIDs.forEach(id => {
        mappedHands.get(id);
    });
    return mappedHands;
}

nextTurn = function() {
    currentPlayerIndex = (currentPlayerIndex + 1) % playerIDs.length;
}

getCurrentPlayer = function() {
    return (IDs && IDs[currentPlayerIndex]) ? IDs[currentPlayerIndex] : '0000';
}

getPlayerExists = function(UID) {
    if(IDs.includes(UID))
        return true
    return false
}


module.exports = {
    newTestGame,
    resumeTestGame,
    // drawCard,
    getCurrentPlayer,
    getPlayerExists
  };