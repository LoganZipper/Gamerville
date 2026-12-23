export const Suits = ['♡', '♢', '♧', '♤'];
export const MonopolyDealSuits = ['Action', 'Property', 'Money', 'Rent'];
export const MonopolyDealRanks = ['Brown', 'Light Blue', 'Pink', 'Orange', 'Red', 'Yellow', 'Green', 'Dark Blue', 'Railroad', 'Utility', 'Action', 'Money'];
export const Ranks = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
export const EuchreRanks = ['9', '10', 'J', 'Q', 'K', 'A'];
export const SpitzerRanks = ['7', '8', '9', '10', 'J', 'Q', 'K', 'A'];


let playingCardIdCounter = 1;

export class PlayingCard {
  suit;
  rank;
  id;

  constructor(suit, rank, id) {
    this.suit = suit;
    this.rank = rank;
    if (id !== undefined) {
      this.id = id;
    } else {
      this.id = playingCardIdCounter++;
    }
  }
}

export class MonoDealCard extends PlayingCard {
  description;
  gameType;

  constructor(suit, rank, bankValue, icon, description, id) {
      super(suit, rank, id);
      this.suit = suit;
      this.rank = rank;
      this.value = bankValue;
      this.icon = icon;
      this.description = description;
  }
}



// //    ╭────────────────╮
// //    │  HAND   CLASS  │
// //    ╰────────────────╯


export class HandContainer {
  cards;

  constructor(initialCards = []) {
    this.cards = initialCards;
  }
}
// //    ╭───────────────╮
// //    │  Data Fields  │
// //    ╰───────────────╯

//     public cards: PlayingCard[] = []; // The cards in the hand

//     constructor(initialCards: PlayingCard[] = []) {
//         this.cards = initialCards;
//     }

// //    ╭────────────────────╮
// //    │  Hand Management   │
// //    ╰────────────────────╯

//     public addCard(card: PlayingCard): void {
//         this.cards.push(card);
//     }

//     public removeCard(card: PlayingCard): void {
//         this.cards = this.cards.filter(c => c !== card);
//     }
// }
