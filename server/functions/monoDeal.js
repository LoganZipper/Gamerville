const { shuffleDeck } = require('./deck.js');
const { HandContainer } = require('../duffle.js');

const IDs = [];
const Hands = [];
var currentPlayerIndex = 0;

newTestGame = function(playerIDs) {
    const fullDeck = shuffleDeck(getMonopolyDealDeck());
    const mappedHands = new Map();
    // IDs.length = 0;
    playerIDs.forEach(id => {
        if (!IDs.includes(id)) {
            IDs.push(id);
        }
    });
    console.log('AAAHHH', IDs);
    playerIDs.forEach(id => {
        mappedHands.set(id, fullDeck.pop() || new HandContainer());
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

getCurrentPlayer = function() {
    console.log('Current Player Index:', currentPlayerIndex);
    console.log('Player IDs:', IDs);
    return (this.playerIDs && this.playerIDs[currentPlayerIndex]) ? this.playerIDs[currentPlayerIndex] : '0000';
}

getMonopolyDealDeck = function() {
    const deck = [];

    deck.push({'Suit':'Property', 'Rank':'Baltic Avenue', 'value': 1, 'icon': 'faShop', 'description': '1 -> $1M\n2 -> $2M'});
    deck.push({'Suit':'Property', 'Rank':'Mediterranean Avenue', 'value': 1, 'icon': 'faShop', 'description': '1 -> $1M\n2 -> $2M'});
    // Utility
    deck.push({'Suit':'Property', 'Rank':'Water Works', 'value': 1, 'icon': 'faShop', 'description': '1 -> $1M\n2 -> $2M'});
    deck.push({'Suit':'Property', 'Rank':'Electric Company', 'value': 1, 'icon': 'faShop', 'description': '1 -> $1M\n2 -> $2M'});
    // Blue
    deck.push({'Suit':'Property', 'Rank':'Boardwalk', 'value': 4, 'icon': 'faShop', 'description': '1 -> $3M\n2 -> $8M'});
    deck.push({'Suit':'Property', 'Rank':'Park Place', 'value': 4, 'icon': 'faShop', 'description': '1 -> $3M\n2 -> $8M'});
    // Green
    deck.push({'Suit':'Property', 'Rank':'North Carolina Avenue', 'value': 4, 'icon': 'faShop', 'description': '1 -> $2M\n2 -> $4M\n3 -> $7M'});
    deck.push({'Suit':'Property', 'Rank':'Pacific Avenue', 'value': 4, 'icon': 'faShop', 'description': '1 -> $2M\n2 -> $4M\n3 -> $7M'});
    deck.push({'Suit':'Property', 'Rank':'Pennsylvania Avenue', 'value': 4, 'icon': 'faShop', 'description': '1 -> $2M\n2 -> $4M\n3 -> $7M'});
    // Sky
    deck.push({'Suit':'Property', 'Rank':'Connecticut Avenue', 'value': 1, 'icon': 'faShop', 'description': '1 -> $1M\n2 -> $2M\n3 -> $3M'});
    deck.push({'Suit':'Property', 'Rank':'Oriental Avenue', 'value': 1, 'icon': 'faShop', 'description': '1 -> $1M\n2 -> $2M\n3 -> $3M'});
    deck.push({'Suit':'Property', 'Rank':'Vermont Avenue', 'value': 1, 'icon': 'faShop', 'description': '1 -> $1M\n2 -> $2M\n3 -> $3M'});
    // Orange
    deck.push({'Suit':'Property', 'Rank':'New York Avenue', 'value': 2, 'icon': 'faShop', 'description': '1 -> $1M\n2 -> $3M\n3 -> $5M'});
    deck.push({'Suit':'Property', 'Rank':'St. James Place', 'value': 2, 'icon': 'faShop', 'description': '1 -> $1M\n2 -> $3M\n3 -> $5M'});
    deck.push({'Suit':'Property', 'Rank':'Tennessee Avenue', 'value': 2, 'icon': 'faShop', 'description': '1 -> $1M\n2 -> $3M\n3 -> $5M'});
    // Pink
    deck.push({'Suit':'Property', 'Rank':'St. Charles Place', 'value': 2, 'icon': 'faShop', 'description': '1 -> $1M\n2 -> $2M\n3 -> $4M'});
    deck.push({'Suit':'Property', 'Rank':'Virginia Avenue', 'value': 2, 'icon': 'faShop', 'description': '1 -> $1M\n2 -> $2M\n3 -> $4M'});
    deck.push({'Suit':'Property', 'Rank':'States Avenue', 'value': 2, 'icon': 'faShop', 'description': '1 -> $1M\n2 -> $2M\n3 -> $4M'});
    // Railroad
    deck.push({'Suit':'Property', 'Rank':'Short Line', 'value': 2, 'icon': 'faRoadBridge', 'description': '1 -> $1M\n2 -> $2M\n3 -> $3M\n4 -> $4M'});
    deck.push({'Suit':'Property', 'Rank':'B. & O. Railroad', 'value': 2, 'icon': 'faRoadBridge', 'description': '1 -> $1M\n2 -> $2M\n3 -> $3M\n4 -> $4M'});
    deck.push({'Suit':'Property', 'Rank':'Reading Railroad', 'value': 2, 'icon': 'faRoadBridge', 'description': '1 -> $1M\n2 -> $2M\n3 -> $3M\n4 -> $4M'});
    deck.push({'Suit':'Property', 'Rank':'Pennsylvania Railroad', 'value': 2, 'icon': 'faRoadBridge', 'description': '1 -> $1M\n2 -> $2M\n3 -> $3M\n4 -> $4M'});
    // Red
    deck.push({'Suit':'Property', 'Rank':'Kentucky Avenue', 'value': 3, 'icon': 'faShop', 'description': '1 -> $2M\n2 -> $3M\n3 -> $6M'});
    deck.push({'Suit':'Property', 'Rank':'Indiana Avenue', 'value': 3, 'icon': 'faShop', 'description': '1 -> $2M\n2 -> $3M\n3 -> $6M'});
    deck.push({'Suit':'Property', 'Rank':'Illinois Avenue', 'value': 3, 'icon': 'faShop', 'description': '1 -> $2M\n2 -> $3M\n3 -> $6M'});
    // Yellow
    deck.push({'Suit':'Property', 'Rank':'Ventnor Avenue', 'value': 3, 'icon': 'faShop', 'description': '1 -> $2M\n2 -> $4M\n3 -> $6M'});
    deck.push({'Suit':'Property', 'Rank':'Marvin Gardens', 'value': 3, 'icon': 'faShop', 'description': '1 -> $2M\n2 -> $4M\n3 -> $6M'});
    deck.push({'Suit':'Property', 'Rank':'Atlantic Avenue', 'value': 3, 'icon': 'faShop', 'description': '1 -> $2M\n2 -> $4M\n3 -> $6M'});

    // --- RENT SECTION ---

    deck.push({'Suit':'Rent', 'Rank':'Universal', 'value': 3, 'icon': 'faMoneyBill', 'description': 'All other players pay you the rent of properties under chosen color.'});
    deck.push({'Suit':'Rent', 'Rank':'Universal', 'value': 3, 'icon': 'faMoneyBill', 'description': 'All other players pay you the rent of properties under chosen color.'});
    deck.push({'Suit':'Rent', 'Rank':'Universal', 'value': 3, 'icon': 'faMoneyBill', 'description': 'All other players pay you the rent of properties under chosen color.'});

    deck.push({'Suit':'Rent', 'Rank':'Green\nBlue', 'value': 1, 'icon': 'faMoneyBill', 'description': 'All other players pay you the rent of properties under chosen color.'});
    deck.push({'Suit':'Rent', 'Rank':'Green\nBlue', 'value': 1, 'icon': 'faMoneyBill', 'description': 'All other players pay you the rent of properties under chosen color.'});

    deck.push({'Suit':'Rent', 'Rank':'Brown\nSky', 'value': 1, 'icon': 'faMoneyBill', 'description': 'All other players pay you the rent of properties under chosen color.'});
    deck.push({'Suit':'Rent', 'Rank':'Brown\nSky', 'value': 1, 'icon': 'faMoneyBill', 'description': 'All other players pay you the rent of properties under chosen color.'});

    deck.push({'Suit':'Rent', 'Rank':'Pink\nOrange', 'value': 1, 'icon': 'faMoneyBill', 'description': 'All other players pay you the rent of properties under chosen color.'});
    deck.push({'Suit':'Rent', 'Rank':'Pink\nOrange', 'value': 1, 'icon': 'faMoneyBill', 'description': 'All other players pay you the rent of properties under chosen color.'});

    deck.push({'Suit':'Rent', 'Rank':'Railroad\nUtility', 'value': 1, 'icon': 'faMoneyBill', 'description': 'All other players pay you the rent of properties under chosen color.'});
    deck.push({'Suit':'Rent', 'Rank':'Railroad\nUtility', 'value': 1, 'icon': 'faMoneyBill', 'description': 'All other players pay you the rent of properties under chosen color.'});

    deck.push({'Suit':'Rent', 'Rank':'Red\nYellow', 'value': 1, 'icon': 'faMoneyBill', 'description': 'All other players pay you the rent of properties under chosen color.'});
    deck.push({'Suit':'Rent', 'Rank':'Red\nYellow', 'value': 1, 'icon': 'faMoneyBill', 'description': 'All other players pay you the rent of properties under chosen color.'});

    // --- ACTION SECTION ---

    // 10 Pass Go cards
    deck.push({'Suit':'Action', 'Rank':'Pass Go', 'value': 1, 'icon': 'faMoneyBill', 'description': 'Draw 2 cards from the deck.'});
    deck.push({'Suit':'Action', 'Rank':'Pass Go', 'value': 1, 'icon': 'faMoneyBill', 'description': 'Draw 2 cards from the deck.'});
    deck.push({'Suit':'Action', 'Rank':'Pass Go', 'value': 1, 'icon': 'faMoneyBill', 'description': 'Draw 2 cards from the deck.'});
    deck.push({'Suit':'Action', 'Rank':'Pass Go', 'value': 1, 'icon': 'faMoneyBill', 'description': 'Draw 2 cards from the deck.'});
    deck.push({'Suit':'Action', 'Rank':'Pass Go', 'value': 1, 'icon': 'faMoneyBill', 'description': 'Draw 2 cards from the deck.'});
    deck.push({'Suit':'Action', 'Rank':'Pass Go', 'value': 1, 'icon': 'faMoneyBill', 'description': 'Draw 2 cards from the deck.'});
    deck.push({'Suit':'Action', 'Rank':'Pass Go', 'value': 1, 'icon': 'faMoneyBill', 'description': 'Draw 2 cards from the deck.'});
    deck.push({'Suit':'Action', 'Rank':'Pass Go', 'value': 1, 'icon': 'faMoneyBill', 'description': 'Draw 2 cards from the deck.'});
    deck.push({'Suit':'Action', 'Rank':'Pass Go', 'value': 1, 'icon': 'faMoneyBill', 'description': 'Draw 2 cards from the deck.'});
    deck.push({'Suit':'Action', 'Rank':'Pass Go', 'value': 1, 'icon': 'faMoneyBill', 'description': 'Draw 2 cards from the deck.'});

    // 2 Deal Breaker cards
    deck.push({'Suit':'Action', 'Rank':'Dealbreaker', 'value': 5, 'icon': 'faExclamation', 'description': 'Steal a complete set of properties from another player.'});
    deck.push({'Suit':'Action', 'Rank':'Dealbreaker', 'value': 5, 'icon': 'faExclamation', 'description': 'Steal a complete set of properties from another player.'});

    // 3 Just Say No cards
    deck.push({'Suit':'Action', 'Rank':'Just Say No', 'value': 4, 'icon': 'faBan', 'description': 'Cancel another player\'s action card.'});
    deck.push({'Suit':'Action', 'Rank':'Just Say No', 'value': 4, 'icon': 'faBan', 'description': 'Cancel another player\'s action card.'});
    deck.push({'Suit':'Action', 'Rank':'Just Say No', 'value': 4, 'icon': 'faBan', 'description': 'Cancel another player\'s action card.'});

    // 3 Debt Collector cards
    deck.push({'Suit':'Action', 'Rank':'Debt Collector', 'value': 3, 'icon': 'faCreditCard', 'description': 'Force another player to pay you $5M.'});
    deck.push({'Suit':'Action', 'Rank':'Debt Collector', 'value': 3, 'icon': 'faCreditCard', 'description': 'Force another player to pay you $5M.'});
    deck.push({'Suit':'Action', 'Rank':'Debt Collector', 'value': 3, 'icon': 'faCreditCard', 'description': 'Force another player to pay you $5M.'});

    // 3 Sly Deal cards
    deck.push({'Suit':'Action', 'Rank':'Sly Deal', 'value': 3, 'icon': 'faUserSecret', 'description': 'Steal a property from another player.'});
    deck.push({'Suit':'Action', 'Rank':'Sly Deal', 'value': 3, 'icon': 'faUserSecret', 'description': 'Steal a property from another player.'});
    deck.push({'Suit':'Action', 'Rank':'Sly Deal', 'value': 3, 'icon': 'faUserSecret', 'description': 'Steal a property from another player.'});

    // 3 Forced Deal cards
    deck.push({'Suit':'Action', 'Rank':'Forced Deal', 'value': 3, 'icon': 'faHandshake', 'description': 'Swap a property with another player.'});
    deck.push({'Suit':'Action', 'Rank':'Forced Deal', 'value': 3, 'icon': 'faHandshake', 'description': 'Swap a property with another player.'});
    deck.push({'Suit':'Action', 'Rank':'Forced Deal', 'value': 3, 'icon': 'faHandshake', 'description': 'Swap a property with another player.'});

    // 3 Hotel cards
    deck.push({'Suit':'Action', 'Rank':'Hotel', 'value': 3, 'icon': 'faHotel', 'description': 'Add a hotel to one of your properties.'});
    deck.push({'Suit':'Action', 'Rank':'Hotel', 'value': 3, 'icon': 'faHotel', 'description': 'Add a hotel to one of your properties.'});
    deck.push({'Suit':'Action', 'Rank':'Hotel', 'value': 3, 'icon': 'faHotel', 'description': 'Add a hotel to one of your properties.'});

    // 3 House cards
    deck.push({'Suit':'Action', 'Rank':'House', 'value': 3, 'icon': 'faHouse', 'description': 'Add a house to one of your properties.'});
    deck.push({'Suit':'Action', 'Rank':'House', 'value': 3, 'icon': 'faHouse', 'description': 'Add a house to one of your properties.'});
    deck.push({'Suit':'Action', 'Rank':'House', 'value': 3, 'icon': 'faHouse', 'description': 'Add a house to one of your properties.'});

    // 3 It's My Birthday cards
    deck.push({'Suit':'Action', 'Rank':'It\'s My Birthday', 'value': 2, 'icon': 'faBirthdayCake', 'description': 'Collect $2M from each player.'});
    deck.push({'Suit':'Action', 'Rank':'It\'s My Birthday', 'value': 2, 'icon': 'faBirthdayCake', 'description': 'Collect $2M from each player.'});
    deck.push({'Suit':'Action', 'Rank':'It\'s My Birthday', 'value': 2, 'icon': 'faBirthdayCake', 'description': 'Collect $2M from each player.'});

    // 2 Double the Rent cards
    deck.push({'Suit':'Action', 'Rank':'Double The Rent', 'value': 2, 'icon': 'faDollarSign', 'description': 'Double the rent on one of your properties.'});
    deck.push({'Suit':'Action', 'Rank':'Double The Rent', 'value': 2, 'icon': 'faDollarSign', 'description': 'Double the rent on one of your properties.'});

    // -- MONEY SECTION ---

    deck.push({'Suit':'Money', 'Rank':'$1M', 'value': 1, 'icon': 'faDollarSign', 'description': 'Send money into bank.'});
    deck.push({'Suit':'Money', 'Rank':'$1M', 'value': 1, 'icon': 'faDollarSign', 'description': 'Send money into bank.'});
    deck.push({'Suit':'Money', 'Rank':'$1M', 'value': 1, 'icon': 'faDollarSign', 'description': 'Send money into bank.'});
    deck.push({'Suit':'Money', 'Rank':'$1M', 'value': 1, 'icon': 'faDollarSign', 'description': 'Send money into bank.'});
    deck.push({'Suit':'Money', 'Rank':'$1M', 'value': 1, 'icon': 'faDollarSign', 'description': 'Send money into bank.'});
    deck.push({'Suit':'Money', 'Rank':'$1M', 'value': 1, 'icon': 'faDollarSign', 'description': 'Send money into bank.'});
    deck.push({'Suit':'Money', 'Rank':'$1M', 'value': 1, 'icon': 'faDollarSign', 'description': 'Send money into bank.'});

    deck.push({'Suit':'Money', 'Rank':'$2M', 'value': 2, 'icon': 'faDollarSign', 'description': 'Send money into bank.'});
    deck.push({'Suit':'Money', 'Rank':'$2M', 'value': 2, 'icon': 'faDollarSign', 'description': 'Send money into bank.'});
    deck.push({'Suit':'Money', 'Rank':'$2M', 'value': 2, 'icon': 'faDollarSign', 'description': 'Send money into bank.'});
    deck.push({'Suit':'Money', 'Rank':'$2M', 'value': 2, 'icon': 'faDollarSign', 'description': 'Send money into bank.'});
    deck.push({'Suit':'Money', 'Rank':'$2M', 'value': 2, 'icon': 'faDollarSign', 'description': 'Send money into bank.'});
    deck.push({'Suit':'Money', 'Rank':'$2M', 'value': 2, 'icon': 'faDollarSign', 'description': 'Send money into bank.'});

    deck.push({'Suit':'Money', 'Rank':'$3M', 'value': 3, 'icon': 'faDollarSign', 'description': 'Send money into bank.'});
    deck.push({'Suit':'Money', 'Rank':'$3M', 'value': 3, 'icon': 'faDollarSign', 'description': 'Send money into bank.'});
    deck.push({'Suit':'Money', 'Rank':'$3M', 'value': 3, 'icon': 'faDollarSign', 'description': 'Send money into bank.'});

    deck.push({'Suit':'Money', 'Rank':'$4M', 'value': 4, 'icon': 'faDollarSign', 'description': 'Send money into bank.'});
    deck.push({'Suit':'Money', 'Rank':'$4M', 'value': 4, 'icon': 'faDollarSign', 'description': 'Send money into bank.'});
    deck.push({'Suit':'Money', 'Rank':'$4M', 'value': 4, 'icon': 'faDollarSign', 'description': 'Send money into bank.'});

    deck.push({'Suit':'Money', 'Rank':'$5M', 'value': 5, 'icon': 'faDollarSign', 'description': 'Send money into bank.'});
    deck.push({'Suit':'Money', 'Rank':'$5M', 'value': 5, 'icon': 'faDollarSign', 'description': 'Send money into bank.'});

    deck.push({'Suit':'Money', 'Rank':'$10M', 'value': 10, 'icon': 'faDollarSign', 'description': 'Send money into bank.'});

    return deck;
}


module.exports = {
    newTestGame,
    isGameExisting,
    resumeExistingGame,
    getCurrentPlayer
  };