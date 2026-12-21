import { Component } from '@angular/core';
import { GenericCard, HandContainer, MonoDealCard } from '../../satchel';
import { GameType, MonoDealCardTitle, MonoDealCardType, PlayerType } from '../../enum';
import { Hand } from '../../hand/hand';
import { faShop, faMoneyBill, faDollarSign, faCreditCard, faExclamation, faHotel, faHouse, faBirthdayCake, faHandshake, faUserSecret, faBan, faRoadBridge } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-monopoly-deal',
  imports: [Hand],
  templateUrl: './monopoly-deal.html',
  styleUrl: './monopoly-deal.scss'
})
export class MonopolyDeal {

  public deck: MonoDealCard[] = [];

   // Player Entities
    public povHand: HandContainer = new HandContainer();
    public oppHand: HandContainer = new HandContainer();
  
    public povPlayingCards: GenericCard[] = [];
    public oppPlayingCards: GenericCard[] = [];
  
  
    public povType: PlayerType = PlayerType.POV;
    public oppType: PlayerType = PlayerType.Opponent;

    public gameType: GameType = GameType.MonopolyDeal;

  //   ╭─────────────╮
  //   │ Constructor │
  //   ╰─────────────╯

  constructor() {}

  ngOnInit() {
    console.log('Monopoly Deal component initialized.');
    
    this.deck = this.generateFullMonopolyDealDeck();
    
    // Shuffle the deck
    for (let i = this.deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.deck[i], this.deck[j]] = [this.deck[j], this.deck[i]];
    }
    
    // Deal 5 cards to the player
    for (let i = 0; i < 5; i++) {
      const card = this.deck.pop();
      if (card) {
        this.povHand.addCard(card);
      }
    }
    console.log('Initial player hand:', this.povHand.cards);
  }



  //   ╭───────────────────────────────╮
  //   │ This is Some Super Shady Shit │
  //   ╰───────────────────────────────╯

  private generateFullMonopolyDealDeck(): Array<MonoDealCard> {
      // Implement the logic to generate a full Monopoly Deal deck here
      // This is a placeholder for the actual implementation
      console.log('Generating full Monopoly Deal deck...');

      const deck: MonoDealCard[] = [];

      // --- PROPERTY SECTION ---

      // Brown
      deck.push(new MonoDealCard(MonoDealCardType.Property, 'Baltic Avenue', 1, faShop, '1 -> $1M\n2 -> $2M'));
      deck.push(new MonoDealCard(MonoDealCardType.Property, 'Mediterranean Avenue', 1, faShop, '1 -> $1M\n2 -> $2M'));
      // Utility
      deck.push(new MonoDealCard(MonoDealCardType.Property, 'Water Works', 1, faShop, '1 -> $1M\n2 -> $2M'));
      deck.push(new MonoDealCard(MonoDealCardType.Property, 'Electric Company', 1, faShop, '1 -> $1M\n2 -> $2M'));
      // Blue
      deck.push(new MonoDealCard(MonoDealCardType.Property, 'Boardwalk', 4, faShop, '1 -> $3M\n2 -> $8M'));
      deck.push(new MonoDealCard(MonoDealCardType.Property, 'Park Place', 4, faShop, '1 -> $3M\n2 -> $8M'));
      // Green
      deck.push(new MonoDealCard(MonoDealCardType.Property, 'North Carolina Avenue', 4, faShop, '1 -> $2M\n2 -> $4M\n3 -> $7M'));
      deck.push(new MonoDealCard(MonoDealCardType.Property, 'Pacific Avenue', 4, faShop, '1 -> $2M\n2 -> $4M\n3 -> $7M'));
      deck.push(new MonoDealCard(MonoDealCardType.Property, 'Pennsylvania Avenue', 4, faShop, '1 -> $2M\n2 -> $4M\n3 -> $7M'));
      // Sky
      deck.push(new MonoDealCard(MonoDealCardType.Property, 'Connecticut Avenue', 1, faShop, '1 -> $1M\n2 -> $2M\n3 -> $3M'));
      deck.push(new MonoDealCard(MonoDealCardType.Property, 'Oriental Avenue', 1, faShop, '1 -> $1M\n2 -> $2M\n3 -> $3M'));
      deck.push(new MonoDealCard(MonoDealCardType.Property, 'Vermont Avenue', 1, faShop, '1 -> $1M\n2 -> $2M\n3 -> $3M'));
      // Orange
      deck.push(new MonoDealCard(MonoDealCardType.Property, 'New York Avenue', 2, faShop, '1 -> $1M\n2 -> $3M\n3 -> $5M'));
      deck.push(new MonoDealCard(MonoDealCardType.Property, 'St. James Place', 2, faShop, '1 -> $1M\n2 -> $3M\n3 -> $5M'));
      deck.push(new MonoDealCard(MonoDealCardType.Property, 'Tennessee Avenue', 2, faShop, '1 -> $1M\n2 -> $3M\n3 -> $5M'));
      // Pink
      deck.push(new MonoDealCard(MonoDealCardType.Property, 'St. Charles Place', 2, faShop, '1 -> $1M\n2 -> $2M\n3 -> $4M'));
      deck.push(new MonoDealCard(MonoDealCardType.Property, 'Virginia Avenue', 2, faShop, '1 -> $1M\n2 -> $2M\n3 -> $4M'));
      deck.push(new MonoDealCard(MonoDealCardType.Property, 'States Avenue', 2, faShop, '1 -> $1M\n2 -> $2M\n3 -> $4M'));
      // Railroad
      deck.push(new MonoDealCard(MonoDealCardType.Property, 'Short Line', 2, faRoadBridge, '1 -> $1M\n2 -> $2M\n3 -> $3M\n4 -> $4M'));
      deck.push(new MonoDealCard(MonoDealCardType.Property, 'B. & O. Railroad', 2, faRoadBridge, '1 -> $1M\n2 -> $2M\n3 -> $3M\n4 -> $4M'));
      deck.push(new MonoDealCard(MonoDealCardType.Property, 'Reading Railroad', 2, faRoadBridge, '1 -> $1M\n2 -> $2M\n3 -> $3M\n4 -> $4M'));
      deck.push(new MonoDealCard(MonoDealCardType.Property, 'Pennsylvania Railroad', 2, faRoadBridge, '1 -> $1M\n2 -> $2M\n3 -> $3M\n4 -> $4M'));
      // Red
      deck.push(new MonoDealCard(MonoDealCardType.Property, 'Kentucky Avenue', 3, faShop, '1 -> $2M\n2 -> $3M\n3 -> $6M'));
      deck.push(new MonoDealCard(MonoDealCardType.Property, 'Indiana Avenue', 3, faShop, '1 -> $2M\n2 -> $3M\n3 -> $6M'));
      deck.push(new MonoDealCard(MonoDealCardType.Property, 'Illinois Avenue', 3, faShop, '1 -> $2M\n2 -> $3M\n3 -> $6M'));
      // Yellow
      deck.push(new MonoDealCard(MonoDealCardType.Property, 'Ventnor Avenue', 3, faShop, '1 -> $2M\n2 -> $4M\n3 -> $6M'));
      deck.push(new MonoDealCard(MonoDealCardType.Property, 'Marvin Gardens', 3, faShop, '1 -> $2M\n2 -> $4M\n3 -> $6M'));
      deck.push(new MonoDealCard(MonoDealCardType.Property, 'Atlantic Avenue', 3, faShop, '1 -> $2M\n2 -> $4M\n3 -> $6M'));

      // --- RENT SECTION ---

      deck.push(new MonoDealCard(MonoDealCardType.Rent, 'Universal', 3, faMoneyBill, 'All other players pay you the rent of properties under chosen color.'));
      deck.push(new MonoDealCard(MonoDealCardType.Rent, 'Universal', 3, faMoneyBill, 'All other players pay you the rent of properties under chosen color.'));
      deck.push(new MonoDealCard(MonoDealCardType.Rent, 'Universal', 3, faMoneyBill, 'All other players pay you the rent of properties under chosen color.'));

      deck.push(new MonoDealCard(MonoDealCardType.Rent, 'Green\nBlue', 1, faMoneyBill, 'All other players pay you the rent of properties under chosen color.'));
      deck.push(new MonoDealCard(MonoDealCardType.Rent, 'Green\nBlue', 1, faMoneyBill, 'All other players pay you the rent of properties under chosen color.'));

      deck.push(new MonoDealCard(MonoDealCardType.Rent, 'Brown\nSky', 1, faMoneyBill, 'All other players pay you the rent of properties under chosen color.'));
      deck.push(new MonoDealCard(MonoDealCardType.Rent, 'Brown\nSky', 1, faMoneyBill, 'All other players pay you the rent of properties under chosen color.'));

      deck.push(new MonoDealCard(MonoDealCardType.Rent, 'Pink\nOrange', 1, faMoneyBill, 'All other players pay you the rent of properties under chosen color.'));
      deck.push(new MonoDealCard(MonoDealCardType.Rent, 'Pink\nOrange', 1, faMoneyBill, 'All other players pay you the rent of properties under chosen color.'));

      deck.push(new MonoDealCard(MonoDealCardType.Rent, 'Railroad\nUtility', 1, faMoneyBill, 'All other players pay you the rent of properties under chosen color.'));
      deck.push(new MonoDealCard(MonoDealCardType.Rent, 'Railroad\nUtility', 1, faMoneyBill, 'All other players pay you the rent of properties under chosen color.'));

      deck.push(new MonoDealCard(MonoDealCardType.Rent, 'Red\nYellow', 1, faMoneyBill, 'All other players pay you the rent of properties under chosen color.'));
      deck.push(new MonoDealCard(MonoDealCardType.Rent, 'Red\nYellow', 1, faMoneyBill, 'All other players pay you the rent of properties under chosen color.'));

      // --- ACTION SECTION ---

      // 10 Pass Go cards
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.PassGo, 1, faMoneyBill, 'Draw 2 cards from the deck.'));
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.PassGo, 1, faMoneyBill, 'Draw 2 cards from the deck.'));
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.PassGo, 1, faMoneyBill, 'Draw 2 cards from the deck.'));
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.PassGo, 1, faMoneyBill, 'Draw 2 cards from the deck.'));
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.PassGo, 1, faMoneyBill, 'Draw 2 cards from the deck.'));
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.PassGo, 1, faMoneyBill, 'Draw 2 cards from the deck.'));
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.PassGo, 1, faMoneyBill, 'Draw 2 cards from the deck.'));
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.PassGo, 1, faMoneyBill, 'Draw 2 cards from the deck.'));
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.PassGo, 1, faMoneyBill, 'Draw 2 cards from the deck.'));
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.PassGo, 1, faMoneyBill, 'Draw 2 cards from the deck.'));

      // 2 Deal Breaker cards
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.DealBreaker, 5, faExclamation, 'Steal a complete set of properties from another player.'));
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.DealBreaker, 5, faExclamation, 'Steal a complete set of properties from another player.'));

      // 3 Just Say No cards
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.JustSayNo, 4, faBan, 'Cancel another player\'s action card.'));
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.JustSayNo, 4, faBan, 'Cancel another player\'s action card.'));
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.JustSayNo, 4, faBan, 'Cancel another player\'s action card.'));

      // 3 Debt Collector cards
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.DebtCollector, 3, faCreditCard, 'Force another player to pay you $5M.'));
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.DebtCollector, 3, faCreditCard, 'Force another player to pay you $5M.'));
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.DebtCollector, 3, faCreditCard, 'Force another player to pay you $5M.'));

      // 3 Sly Deal cards
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.SlyDeal, 3, faUserSecret, 'Steal a property from another player.'));
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.SlyDeal, 3, faUserSecret, 'Steal a property from another player.'));
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.SlyDeal, 3, faUserSecret, 'Steal a property from another player.'));

      // 3 Forced Deal cards
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.ForcedDeal, 3, faHandshake, 'Swap a property with another player.'));
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.ForcedDeal, 3, faHandshake, 'Swap a property with another player.'));
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.ForcedDeal, 3, faHandshake, 'Swap a property with another player.'));

      // 3 Hotel cards
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.Hotel, 4, faHotel, 'Add a hotel to one of your properties.'));
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.Hotel, 4, faHotel, 'Add a hotel to one of your properties.'));
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.Hotel, 4, faHotel, 'Add a hotel to one of your properties.'));

      // 3 House cards
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.House, 3, faHouse, 'Add a house to one of your properties.'));
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.House, 3, faHouse, 'Add a house to one of your properties.'));
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.House, 3, faHouse, 'Add a house to one of your properties.'));

      // 3 It's My Birthday cards
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.ItsMyBirthday, 2, faBirthdayCake, 'Collect $2M from each player.'));
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.ItsMyBirthday, 2, faBirthdayCake, 'Collect $2M from each player.'));
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.ItsMyBirthday, 2, faBirthdayCake, 'Collect $2M from each player.'));

      // 2 Double the Rent cards
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.DoubleTheRent, 2, faDollarSign, 'Double the rent on one of your properties.'));
      deck.push(new MonoDealCard(MonoDealCardType.Action, MonoDealCardTitle.DoubleTheRent, 2, faDollarSign, 'Double the rent on one of your properties.'));

      // -- MONEY SECTION ---

      deck.push(new MonoDealCard(MonoDealCardType.Money, MonoDealCardTitle.$1M, 1, faDollarSign, 'Send money into bank.'));
      deck.push(new MonoDealCard(MonoDealCardType.Money, MonoDealCardTitle.$1M, 1, faDollarSign, 'Send money into bank.'));
      deck.push(new MonoDealCard(MonoDealCardType.Money, MonoDealCardTitle.$1M, 1, faDollarSign, 'Send money into bank.'));
      deck.push(new MonoDealCard(MonoDealCardType.Money, MonoDealCardTitle.$1M, 1, faDollarSign, 'Send money into bank.'));
      deck.push(new MonoDealCard(MonoDealCardType.Money, MonoDealCardTitle.$1M, 1, faDollarSign, 'Send money into bank.'));
      deck.push(new MonoDealCard(MonoDealCardType.Money, MonoDealCardTitle.$1M, 1, faDollarSign, 'Send money into bank.'));
      deck.push(new MonoDealCard(MonoDealCardType.Money, MonoDealCardTitle.$1M, 1, faDollarSign, 'Send money into bank.'));

      deck.push(new MonoDealCard(MonoDealCardType.Money, MonoDealCardTitle.$2M, 2, faDollarSign, 'Send money into bank.'));
      deck.push(new MonoDealCard(MonoDealCardType.Money, MonoDealCardTitle.$2M, 2, faDollarSign, 'Send money into bank.'));
      deck.push(new MonoDealCard(MonoDealCardType.Money, MonoDealCardTitle.$2M, 2, faDollarSign, 'Send money into bank.'));
      deck.push(new MonoDealCard(MonoDealCardType.Money, MonoDealCardTitle.$2M, 2, faDollarSign, 'Send money into bank.'));
      deck.push(new MonoDealCard(MonoDealCardType.Money, MonoDealCardTitle.$2M, 2, faDollarSign, 'Send money into bank.'));

      deck.push(new MonoDealCard(MonoDealCardType.Money, MonoDealCardTitle.$3M, 3, faDollarSign, 'Send money into bank.'));
      deck.push(new MonoDealCard(MonoDealCardType.Money, MonoDealCardTitle.$3M, 3, faDollarSign, 'Send money into bank.'));
      deck.push(new MonoDealCard(MonoDealCardType.Money, MonoDealCardTitle.$3M, 3, faDollarSign, 'Send money into bank.'));

      deck.push(new MonoDealCard(MonoDealCardType.Money, MonoDealCardTitle.$4M, 4, faDollarSign, 'Send money into bank.'));
      deck.push(new MonoDealCard(MonoDealCardType.Money, MonoDealCardTitle.$4M, 4, faDollarSign, 'Send money into bank.'));
      deck.push(new MonoDealCard(MonoDealCardType.Money, MonoDealCardTitle.$4M, 4, faDollarSign, 'Send money into bank.'));

      deck.push(new MonoDealCard(MonoDealCardType.Money, MonoDealCardTitle.$5M, 5, faDollarSign, 'Send money into bank.'));
      deck.push(new MonoDealCard(MonoDealCardType.Money, MonoDealCardTitle.$5M, 5, faDollarSign, 'Send money into bank.'));

      deck.push(new MonoDealCard(MonoDealCardType.Money, MonoDealCardTitle.$10M, 10, faDollarSign, 'Send money into bank.'));

      return deck;
  }
}
