export enum DeckType {
    Standard = 'standard',
    Euchre = 'euchre',
    Spitzer = 'spitzer'
}

export enum Suit {
    Heart = '♡',
    Diamond = '♢',
    Club = '♧',
    Spade = '♤'
}

export enum CardAction {
    Play = 'play',
    Discard = 'discard',
    Pass = 'pass',
    Draw = 'draw',

    Custom = 'custom' // For game-specific actions that don't fit the standard ones || Implement with [PLACEHOLDER] custom class
}

export enum PigeonDestination {
    POV = 'pov',
    Opponent = 'opponent',
    Battlefield = 'battlefield'
}

export enum PlayerType {
  POV = 'pov',
  Opponent = 'opponent',
}


export enum Game {
  Home = 'test-game',
  Euchre = 'euchre',
  Experiment = 'experiment',
  Cribbage = 'cribbage',
  MonoDeal = 'deal',
}

export enum GameType {
    Standard = 'standard',
    MonopolyDeal = 'monopoly-deal',
}

export enum MonoDealCardType {
    Property = 'property',
    Action = 'action',
    Money = 'money',
    Rent = 'rent'
}

export enum MonoDealCardTitle {
    DealBreaker = 'Deal Breaker',
    JustSayNo = 'Just Say No',
    DebtCollector = 'Debt Collector',
    SlyDeal = 'Sly Deal',
    ForcedDeal = 'Forced Deal',
    PassGo = 'Pass Go',
    Hotel = 'Hotel',
    House = 'House',
    ItsMyBirthday = "It's My Birthday",
    DoubleTheRent = 'Double the Rent',
    $1M = '$1M',
    $2M = '$2M',
    $3M = '$3M',
    $4M = '$4M',
    $5M = '$5M',
    $10M = '$10M',
    PropertyWild = 'Property Wild',
    PropertyMulti = 'Property Multi',
    RentWild = 'Rent Wild',
    RentMulti = 'Rent Multi',
    Property = 'Property',
}