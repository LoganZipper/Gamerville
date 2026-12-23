const { shuffleDeck, dealCards } = require('./deck.js');
const { HandContainer, MonoDealCard } = require('../duffle.js');
const { faShop, faRoadBridge, faMoneyBill, faExclamation, faBan, faCreditCard, faUserSecret, faHandshake, faHotel, faHouse, faBirthdayCake, faDollarSign } = require('@fortawesome/free-solid-svg-icons');

const IDs = [];
const mappedHands = new Map();
var currentPlayerIndex = 0;

newTestGame = function(playerIDs) {
    console.log('new test game MONOPOLY DEAL')
    const fullDeck = getMonopolyDealDeck();
    shuffleDeck(fullDeck);
    const properDeal = dealCards(fullDeck);
    console.log(properDeal)

    playerIDs.forEach(id => {
        if (!IDs.includes(id)) {
            IDs.push(id);
            mappedHands.set(id, properDeal.pop() || new HandContainer());
        }
    });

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

    // TODO: Implement config for variable card amounts by player count
    //  i.e.  Pass Go   ->   Duo: 6  |  Trio: 8  |  Quad: 10
    
    const deck = [];

    deck.push(new MonoDealCard('Property','Baltic Avenue', 1, faShop, '1 -> $1M\n2 -> $2M'));
    deck.push(new MonoDealCard('Property','Mediterranean Avenue', 1, faShop, '1 -> $1M\n2 -> $2M'));
    // Utility
    deck.push(new MonoDealCard('Property','Water Works', 1, faShop, '1 -> $1M\n2 -> $2M'));
    deck.push(new MonoDealCard('Property','Electric Company', 1, faShop, '1 -> $1M\n2 -> $2M'));
    // Blue
    deck.push(new MonoDealCard('Property','Boardwalk', 4, faShop, '1 -> $3M\n2 -> $8M'));
    deck.push(new MonoDealCard('Property','Park Place', 4, faShop, '1 -> $3M\n2 -> $8M'));
    // Green
    deck.push(new MonoDealCard('Property','North Carolina Avenue', 4, faShop, '1 -> $2M\n2 -> $4M\n3 -> $7M'));
    deck.push(new MonoDealCard('Property','Pacific Avenue', 4, faShop, '1 -> $2M\n2 -> $4M\n3 -> $7M'));
    deck.push(new MonoDealCard('Property','Pennsylvania Avenue', 4, faShop, '1 -> $2M\n2 -> $4M\n3 -> $7M'));
    // Sky
    deck.push(new MonoDealCard('Property','Connecticut Avenue', 1, faShop, '1 -> $1M\n2 -> $2M\n3 -> $3M'));
    deck.push(new MonoDealCard('Property','Oriental Avenue', 1, faShop, '1 -> $1M\n2 -> $2M\n3 -> $3M'));
    deck.push(new MonoDealCard('Property','Vermont Avenue', 1, faShop, '1 -> $1M\n2 -> $2M\n3 -> $3M'));
    // Orange
    deck.push(new MonoDealCard('Property','New York Avenue', 2, faShop, '1 -> $1M\n2 -> $3M\n3 -> $5M'));
    deck.push(new MonoDealCard('Property','St. James Place', 2, faShop, '1 -> $1M\n2 -> $3M\n3 -> $5M'));
    deck.push(new MonoDealCard('Property','Tennessee Avenue', 2, faShop, '1 -> $1M\n2 -> $3M\n3 -> $5M'));
    // Pink
    deck.push(new MonoDealCard('Property','St. Charles Place', 2, faShop, '1 -> $1M\n2 -> $2M\n3 -> $4M'));
    deck.push(new MonoDealCard('Property','Virginia Avenue', 2, faShop, '1 -> $1M\n2 -> $2M\n3 -> $4M'));
    deck.push(new MonoDealCard('Property','States Avenue', 2, faShop, '1 -> $1M\n2 -> $2M\n3 -> $4M'));
    // Railroad
    deck.push(new MonoDealCard('Property','Short Line', 2, faRoadBridge, '1 -> $1M\n2 -> $2M\n3 -> $3M\n4 -> $4M'));
    deck.push(new MonoDealCard('Property','B. & O. Railroad', 2, faRoadBridge, '1 -> $1M\n2 -> $2M\n3 -> $3M\n4 -> $4M'));
    deck.push(new MonoDealCard('Property','Reading Railroad', 2, faRoadBridge, '1 -> $1M\n2 -> $2M\n3 -> $3M\n4 -> $4M'));
    deck.push(new MonoDealCard('Property','Pennsylvania Railroad', 2, faRoadBridge, '1 -> $1M\n2 -> $2M\n3 -> $3M\n4 -> $4M'));
    // Red
    deck.push(new MonoDealCard('Property','Kentucky Avenue', 3, faShop, '1 -> $2M\n2 -> $3M\n3 -> $6M'));
    deck.push(new MonoDealCard('Property','Indiana Avenue', 3, faShop, '1 -> $2M\n2 -> $3M\n3 -> $6M'));
    deck.push(new MonoDealCard('Property','Illinois Avenue', 3, faShop, '1 -> $2M\n2 -> $3M\n3 -> $6M'));
    // Yellow
    deck.push(new MonoDealCard('Property','Ventnor Avenue', 3, faShop, '1 -> $2M\n2 -> $4M\n3 -> $6M'));
    deck.push(new MonoDealCard('Property','Marvin Gardens', 3, faShop, '1 -> $2M\n2 -> $4M\n3 -> $6M'));
    deck.push(new MonoDealCard('Property','Atlantic Avenue', 3, faShop, '1 -> $2M\n2 -> $4M\n3 -> $6M'));

    // --- RENT SECTION ---

    deck.push(new MonoDealCard('Rent','Universal', 3, faMoneyBill, 'All other players pay you the rent of properties under chosen color.'));
    deck.push(new MonoDealCard('Rent','Universal', 3, faMoneyBill, 'All other players pay you the rent of properties under chosen color.'));
    deck.push(new MonoDealCard('Rent','Universal', 3, faMoneyBill, 'All other players pay you the rent of properties under chosen color.'));


    deck.push(new MonoDealCard('Rent','Green\nBlue', 1, faMoneyBill, 'All other players pay you the rent of properties under chosen color.'));
    deck.push(new MonoDealCard('Rent','Green\nBlue', 1, faMoneyBill, 'All other players pay you the rent of properties under chosen color.'));

    deck.push(new MonoDealCard('Rent','Brown\nSky', 1, faMoneyBill, 'All other players pay you the rent of properties under chosen color.'));
    deck.push(new MonoDealCard('Rent','Brown\nSky', 1, faMoneyBill, 'All other players pay you the rent of properties under chosen color.'));

    deck.push(new MonoDealCard('Rent','Pink\nOrange', 1, faMoneyBill, 'All other players pay you the rent of properties under chosen color.'));
    deck.push(new MonoDealCard('Rent','Pink\nOrange', 1, faMoneyBill, 'All other players pay you the rent of properties under chosen color.'));

    deck.push(new MonoDealCard('Rent','Railroad\nUtility', 1, faMoneyBill, 'All other players pay you the rent of properties under chosen color.'));
    deck.push(new MonoDealCard('Rent','Railroad\nUtility', 1, faMoneyBill, 'All other players pay you the rent of properties under chosen color.'));

    deck.push(new MonoDealCard('Rent','Red\nYellow', 1, faMoneyBill, 'All other players pay you the rent of properties under chosen color.'));
    deck.push(new MonoDealCard('Rent','Red\nYellow', 1, faMoneyBill, 'All other players pay you the rent of properties under chosen color.'));

    // --- ACTION SECTION ---

    // 8 Pass Go cards
    deck.push(new MonoDealCard('Action','Pass Go', 1, faMoneyBill, 'Draw 2 cards from the deck.'));
    deck.push(new MonoDealCard('Action','Pass Go', 1, faMoneyBill, 'Draw 2 cards from the deck.'));
    deck.push(new MonoDealCard('Action','Pass Go', 1, faMoneyBill, 'Draw 2 cards from the deck.'));
    deck.push(new MonoDealCard('Action','Pass Go', 1, faMoneyBill, 'Draw 2 cards from the deck.'));
    deck.push(new MonoDealCard('Action','Pass Go', 1, faMoneyBill, 'Draw 2 cards from the deck.'));
    deck.push(new MonoDealCard('Action','Pass Go', 1, faMoneyBill, 'Draw 2 cards from the deck.'));
    deck.push(new MonoDealCard('Action','Pass Go', 1, faMoneyBill, 'Draw 2 cards from the deck.'));
    deck.push(new MonoDealCard('Action','Pass Go', 1, faMoneyBill, 'Draw 2 cards from the deck.'));

    // 2 Deal Breaker cards
    deck.push(new MonoDealCard('Action','Hotel', 5, faExclamation, 'Steal a complete set of properties from another player.'));
    deck.push(new MonoDealCard('Action','Hotel', 5, faExclamation, 'Steal a complete set of properties from another player.'));

    // 3 Just Say No cards
    deck.push(new MonoDealCard('Action','Just Say No', 4, faBan, 'Cancel another player\'s action card.'));
    deck.push(new MonoDealCard('Action','Just Say No', 4, faBan, 'Cancel another player\'s action card.'));
    deck.push(new MonoDealCard('Action','Just Say No', 4, faBan, 'Cancel another player\'s action card.'));

    // 3 Debt Collector cards
    deck.push(new MonoDealCard('Action','Debt Collector', 3, faCreditCard, 'Force another player to pay you $5M.'));
    deck.push(new MonoDealCard('Action','Debt Collector', 3, faCreditCard, 'Force another player to pay you $5M.'));
    deck.push(new MonoDealCard('Action','Debt Collector', 3, faCreditCard, 'Force another player to pay you $5M.'));

    // 3 Sly Deal cards
    deck.push(new MonoDealCard('Action','Sly Deal', 3, faUserSecret, 'Steal a property from another player.'));
    deck.push(new MonoDealCard('Action','Sly Deal', 3, faUserSecret, 'Steal a property from another player.'));
    deck.push(new MonoDealCard('Action','Sly Deal', 3, faUserSecret, 'Steal a property from another player.'));

    // 3 Forced Deal cards
    deck.push(new MonoDealCard('Action','Forced Deal', 3, faHandshake, 'Swap a property with another player.'));
    deck.push(new MonoDealCard('Action','Forced Deal', 3, faHandshake, 'Swap a property with another player.'));
    deck.push(new MonoDealCard('Action','Forced Deal', 3, faHandshake, 'Swap a property with another player.'));

    // 2 Hotel cards
    deck.push(new MonoDealCard('Action','Hotel', 3, faHotel, 'Add a hotel to one of your properties.'));
    deck.push(new MonoDealCard('Action','Hotel', 3, faHotel, 'Add a hotel to one of your properties.'));

    // 3 House cards
    deck.push(new MonoDealCard('Action','House', 3, faHouse, 'Add a house to one of your properties.'));
    deck.push(new MonoDealCard('Action','House', 3, faHouse, 'Add a house to one of your properties.'));
    deck.push(new MonoDealCard('Action','House', 3, faHouse, 'Add a house to one of your properties.'));

    // 3 It's My Birthday cards
    deck.push(new MonoDealCard('Action','It\'s My Birthday', 2, faBirthdayCake, 'Collect $2M from each player.'));
    deck.push(new MonoDealCard('Action','It\'s My Birthday', 2, faBirthdayCake, 'Collect $2M from each player.'));
    deck.push(new MonoDealCard('Action','It\'s My Birthday', 2, faBirthdayCake, 'Collect $2M from each player.'));

    // 2 Double the Rent cards
    deck.push(new MonoDealCard('Action','2x Rent', 2, faDollarSign, 'Use with Rent card to double it!'));
    deck.push(new MonoDealCard('Action','2x Rent', 2, faDollarSign, 'Use with Rent card to double it!'));

    // -- MONEY SECTION ---

    deck.push(new MonoDealCard('Money','$1M', 1, faDollarSign, 'Send money into bank.'));
    deck.push(new MonoDealCard('Money','$1M', 1, faDollarSign, 'Send money into bank.'));
    deck.push(new MonoDealCard('Money','$1M', 1, faDollarSign, 'Send money into bank.'));
    deck.push(new MonoDealCard('Money','$1M', 1, faDollarSign, 'Send money into bank.'));
    deck.push(new MonoDealCard('Money','$1M', 1, faDollarSign, 'Send money into bank.'));
    deck.push(new MonoDealCard('Money','$1M', 1, faDollarSign, 'Send money into bank.'));
    deck.push(new MonoDealCard('Money','$1M', 1, faDollarSign, 'Send money into bank.'));    

    deck.push(new MonoDealCard('Money','$2M', 2, faDollarSign, 'Send money into bank.'));
    deck.push(new MonoDealCard('Money','$2M', 2, faDollarSign, 'Send money into bank.'));
    deck.push(new MonoDealCard('Money','$2M', 2, faDollarSign, 'Send money into bank.'));
    deck.push(new MonoDealCard('Money','$2M', 2, faDollarSign, 'Send money into bank.'));
    deck.push(new MonoDealCard('Money','$2M', 2, faDollarSign, 'Send money into bank.'));
    deck.push(new MonoDealCard('Money','$2M', 2, faDollarSign, 'Send money into bank.'));

    deck.push(new MonoDealCard('Money','$3M', 3, faDollarSign, 'Send money into bank.'));
    deck.push(new MonoDealCard('Money','$3M', 3, faDollarSign, 'Send money into bank.'));
    deck.push(new MonoDealCard('Money','$3M', 3, faDollarSign, 'Send money into bank.'));

    deck.push(new MonoDealCard('Money','$4M', 4, faDollarSign, 'Send money into bank.'));
    deck.push(new MonoDealCard('Money','$4M', 4, faDollarSign, 'Send money into bank.'));
    deck.push(new MonoDealCard('Money','$4M', 4, faDollarSign, 'Send money into bank.'));

    deck.push(new MonoDealCard('Money','$5M', 5, faDollarSign, 'Send money into bank.'));
    deck.push(new MonoDealCard('Money','$5M', 5, faDollarSign, 'Send money into bank.'));

    deck.push(new MonoDealCard('Money','$10M', 10, faDollarSign, 'Send money into bank.'));

    return deck;
}


module.exports = {
    newTestGame,
    isGameExisting,
    resumeExistingGame,
    getCurrentPlayer
  };