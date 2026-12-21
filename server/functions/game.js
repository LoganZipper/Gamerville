
const { prepareNewSimpleGame } = require('./deck.js');
const { HandContainer } = require('../duffle.js');

const IDs = [];
const Hands = [];
var currentPlayerIndex = 0;

newTestGame = function(playerIDs) {
    const casinoDeal = prepareNewSimpleGame();
    const mappedHands = new Map();
    // IDs.length = 0;
    playerIDs.forEach(id => {
        if (!IDs.includes(id)) {
            IDs.push(id);
        }
    });
    console.log('AAAHHH', IDs);
    playerIDs.forEach(id => {
        mappedHands.set(id, casinoDeal.pop() || new HandContainer());
    });
    console.log('Mapped Hands:');
    for (const [id, hand] of mappedHands.entries()) {
        Hands.push({id, hand});
        console.log(`Player ID: ${id}, Hand: ${hand.cards.map(card => `${card.rank}${card.suit}`).join(', ')}`);
    }
    return mappedHands;
}

resumeExistingGame = function(playerIDs) {
    const mappedHands = new Map();
    playerIDs.forEach(id => {
        const existingHand = Hands.find(hand => hand.id === id);
        if (existingHand) {
            mappedHands.set(id, existingHand.hand);
        }
    });
    if (mappedHands.size != playerIDs.length) {
        return null; // Not all player IDs have existing hands
    }
    return mappedHands;
}

isGameExisting = function(playerIDs) {
    return playerIDs.every(id => IDs.includes(id));
}

nextTurn = function() {
    currentPlayerIndex = (currentPlayerIndex + 1) % playerIDs.length;
}

// drawCard - Where drawing card ends current turn
// drawCard = function(playerID) {
//     const playerHand = mappedHands.get(playerID);
//     if (playerHand) {
//         const card = playerHand.drawCard();
//         nextTurn();
//         return card;
//     }
//     return null;
// }


getCurrentPlayer = function() {
    console.log('Current Player Index:', currentPlayerIndex);
    console.log('Player IDs:', IDs);
    return (this.playerIDs && this.playerIDs[currentPlayerIndex]) ? this.playerIDs[currentPlayerIndex] : '0000';
}


module.exports = {
    newTestGame,
    isGameExisting,
    resumeExistingGame,
    // drawCard,
    getCurrentPlayer
  };