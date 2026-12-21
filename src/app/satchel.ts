// Stephen's Bag of Holding
//   ft. a deck of many things

import { IconProp } from "@fortawesome/fontawesome-svg-core";
import { Game, GameType, PigeonDestination } from "./enum";


//    ╭───────────────╮
//    │   Constants   │
//    ╰───────────────╯

export const Suits = ['♡', '♢', '♧', '♤'];


export const Ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
export const StandardScoresAceHigh = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 10, 10, 10, 11]; // Extra 11 for Ace high
export const StandardScoresAceLow = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 10, 10, 10]; // Ace low only

export const EuchreRanks = ['9', '10', 'J', 'Q', 'K', 'A'];
export const EuchreScores = [1, 2, 3, 4, 5, 6]; // Corresponding to EuchreRanks
export const EuchreTrumpScores = [11, 12, 17, 13, 14, 15]; // Corresponding to EuchreRanks
export const EuchreAltColorScores = [1, 2, 16, 3, 4, 5]; // Left Bower ts
//TODO: In game, J^ get +11 to value when trump is declared
//               Jv get +10 to value when trump is declared

export const SpitzerRanks = ['7', '8', '9', '10', 'J', 'Q', 'K', 'A'];


export const _GENERATE_ = 'generate';
export const _GAME_DATA_ = 'gameData';
export const _INIT_TEST_GAME_ = 'initTestGame';
export const _INIT_MONO_DEAL_GAME_ = 'initMonoDealGame';
export const _HANDSHAKE_ = 'handshake';

export const _HANDSHAKE_MESSAGE_ = 'Welcome, Wanderer';


export const THIS_IS_A_COMMENT = false;

export const LOCAL_ID = 'UID';
export const DEFAULT_USER = '. . .';




//    ╭──────────────────╮
//    │   CARD   CLASS   │
//    ╰──────────────────╯

let playingCardIdCounter = 1;

export abstract class GenericCard {
  id: number;
  value: number = this.getDefaultValue();
  abstract suit: string;
  abstract rank: string;
  abstract icon: IconProp | undefined;
  abstract description: string;
  abstract gameType: GameType;

  constructor(id?: number) {
    if (id !== undefined) {
      this.id = id;
    } else {
      this.id = playingCardIdCounter++;
    }
  }

  getDefaultValue(): number {
    return this.value || 0; // Default value is 0 if not set
  }

  getRank(): string {
    return this.rank;
  }

  getSuit(): string {
    return this.suit;
  }

  getDescription(): string {
    return this.description;
  }

  getIcon(): IconProp | undefined {
    return this.icon;
  }
}


export class PlayingCard extends GenericCard {
  suit: string;
  rank: string;
  icon: IconProp | undefined = undefined;
  description: string = 'A standard playing card';
  gameType: GameType = GameType.Standard;

  constructor(suit: string, rank: string);
  constructor(suit: string, rank: string, id: number);
  constructor(suit: string, rank: string, value?: number, id?: number) {
    super(id);
    this.suit = suit;
    this.rank = rank;
    this.value = value !== undefined ? value : this.getDefaultValue();
  }

  override getDefaultValue(): number {
    const rankIndex = Ranks.indexOf(this.rank);
    return rankIndex !== -1 ? rankIndex + 2 : 0;
  }
}

export class MonoDealCard extends GenericCard {
    suit: string;
    rank: string;
    icon: IconProp | undefined;
    description: string;
    gameType: GameType = GameType.MonopolyDeal;

    constructor(suit: string, rank: string, bankValue: number, icon: IconProp | undefined, description: string, id?: number) {
        super(id);
        this.suit = suit;
        this.rank = rank;
        this.value = bankValue;
        this.icon = icon;
        this.description = description;
    }
}

// export class ActionCard extends GenericCard {}


//    ╭─────────────────────╮
//    │  GAMESTATE   CLASS  │
//    ╰─────────────────────╯

export class GameState {
    players: string[];
    currentPlayerIndex: number;

    constructor(players: string[]) {
        this.players = players;
        this.currentPlayerIndex = 0;
    }
}


export class CribbageGamestate extends GameState {
    hand: PlayingCard[];
    crib: PlayingCard[];
    score: number;

    constructor(players: string[]) {
        super(players);
        this.crib = [];
        this.hand = [];
        this.score = 0;
    }
}


//    ╭──────────────────╮
//    │  PIGEON   CLASS  │
//    ╰──────────────────╯

// Pigeons are gamestate messages that can carry any data payload. 
// They are the primary way the server communicates game updates to the client, 
//     and can also be used for client-to-server communication when necessary. 
// **The "destination" field indicates where the pigeon should be delivered in the client application (e.g., to update the player's hand, to update the opponent's hand, or to update the battlefield).
// **The optional "id" field can be used for tracking specific cards or actions, especially in games where card identity matters.

export class Pigeon {
    card!: GenericCard;
    destination!: PigeonDestination;
    id?: number; // Optional ID for card tracking

    constructor(card: GenericCard, destination: PigeonDestination, id?: number) {
        this.card = card;
        this.destination = destination;
        this.id = id;
    }
}

export class UltraPigeon {
    cards!: GenericCard[];
    destination!: PigeonDestination;

    constructor(cards: GenericCard[], destination: PigeonDestination) {
        this.cards = cards;
        this.destination = destination;
    }
}

export class GamePigeon {
    game!: Game;

    constructor(game: Game) {
        this.game = game;
    }
}


export class ManPigeon {
    isMan!: boolean;

    constructor(isMan: boolean) {
        this.isMan = isMan;
    }
}



//    ╭────────────────╮
//    │  HAND   CLASS  │
//    ╰────────────────╯

// export class TheTrueHand {
//     cards: GenericCard[];

//     constructor(cards: PlayingCard[]) {
//         this.cards = cards;
//     }
// }

export class HandContainer { // extends TheTrueHand

    public cards: GenericCard[] = []; // The cards in the hand

    constructor(initialCards: GenericCard[] = []) {
        this.cards = initialCards;
    }

//    ╭────────────────────╮
//    │  Hand Management   │
//    ╰────────────────────╯

    public addCard(card: GenericCard): void {
        this.cards.push(card);
    }

    public removeCard(card: GenericCard): void {
        this.cards = this.cards.filter(c => c !== card);
    }
}
