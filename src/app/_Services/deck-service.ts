import { Injectable } from '@angular/core';
import { DeckType, Game } from '../enum';
import { PlayingCard, HandContainer, Suits, Ranks, GenericCard } from '../satchel';

@Injectable({
  providedIn: 'root'
})
export class DeckService {

  //    ╭───────────────╮
  //    │  Data Fields  │
  //    ╰───────────────╯

  public selectedGame: Game = Game.Home; // Default game type
  public selectedDeck: DeckType = DeckType.Standard; // Default deck type
  public commonDeck: GenericCard[] = []; // The deck that is shared among players


  //    ╭────────────────────╮
  //    │  Card Preferences  │
  //    ╰────────────────────╯


  public selectDeck(deckType: DeckType): void {
    this.selectedDeck = deckType;
  }

  public generateDeck(): PlayingCard[] {
    switch (this.selectedDeck) {
      case DeckType.Euchre:
        return this.createEuchreDeck();
      case DeckType.Spitzer:
        return this.createSpitzerDeck();
      default:
        return this.createFullDeck();
    }
  }

  //    ╭───────────────────────────╮
  //    │  Card Generation Methods  │
  //    ╰───────────────────────────╯

   /**
     * Creates a standard deck of cards with 52 unique cards.
     * Each card has a suit and a rank.
     * @returns An array of Card objects representing the deck.
     */
    private createFullDeck(): PlayingCard[] {
      const deck: PlayingCard[] = [];

      for (const suit of Suits) {
        for (const rank of Ranks) {
          deck.push(new PlayingCard(suit, rank));
        }
      }
      return deck;
    }


    /**
     * Creates a Euchre deck with 24 unique cards.
     * Each card has a suit and a rank.
     * @returns An array of Card objects representing the Euchre deck.
     */
    private createEuchreDeck(): PlayingCard[] {
      const deck: PlayingCard[] = [];

      for (const suit of Suits) {
        for (const rank of Ranks) {
          deck.push(new PlayingCard(suit, rank));
        }
      }
      return deck;
    }


    /**
     * Creates a Spitzer deck with 32 unique cards.
     * Each card has a suit and a rank.
     * @returns An array of Card objects representing the Spitzer deck.
     */
    private createSpitzerDeck(): PlayingCard[] {
      const deck: PlayingCard[] = [];

      for (const suit of Suits) {
        for (const rank of Ranks) {
          deck.push(new PlayingCard(suit, rank));
        }
      }
      return deck;
    }


//    ╭───────────────────╮
//    │  Private Methods  │
//    ╰───────────────────╯

  /**
   * Shuffles the deck of cards using the Fisher-Yates algorithm.
   * @param deck The array of Card objects to shuffle.
   */
  private shuffleDeck(deck: GenericCard[]): void {
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
  }



  //    ╭───────────────────────────╮
  //    │  Card Generation Methods  │
  //    ╰───────────────────────────╯

  /**
  |* Deals cards to the player and opponent.
  |* The player receives the first 5 cards, and the opponent receives the next 5 cards.
  |* The remaining cards are left in the common deck.
  |**/
  private dealCards(): HandContainer[] {
    const hands: HandContainer[] = [];
    const playerHand = new HandContainer();
    const oppHand = new HandContainer();
    let handReduction = 0;
    
    switch(this.selectedGame) {
      case Game.Cribbage: 
        playerHand.cards = this.commonDeck.slice(0, 6);
        oppHand.cards = this.commonDeck.slice(6, 12);
        handReduction = 12;
        break;
      case Game.Euchre: 
        playerHand.cards = this.commonDeck.slice(0, 6);
        oppHand.cards = this.commonDeck.slice(6, 12);
        handReduction = 12;
        break;
      default:
        playerHand.cards = this.commonDeck.slice(0, 6);
        oppHand.cards = this.commonDeck.slice(6, 12);
        handReduction = 12;
    }

    hands.push(playerHand, oppHand);
    this.commonDeck = this.commonDeck.slice(handReduction);
    return hands;
  }


  //    ╭────────────────────╮
  //    │  Prepare New Game  │
  //    ╰────────────────────╯

  public prepareNewGame(): HandContainer[] {
    this.commonDeck = this.generateDeck();
    this.shuffleDeck(this.commonDeck);
    return this.dealCards();
  }


}
