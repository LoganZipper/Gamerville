import { GameType, PlayerType } from './../enum';
import { BattleService } from '../_Services/battle-service';
import { AnimationStation } from '../_Services/animation-station';
import { Component, Input, SimpleChanges } from '@angular/core';
import { PlayingCard, HandContainer, GenericCard } from '../satchel';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { Card } from "../card/card";

@Component({
  selector: 'app-hand',
  imports: [CommonModule, Card],
  templateUrl: './hand.html',
  styleUrl: './hand.scss'
})
export class Hand {
@Input() playerType: PlayerType = PlayerType.Opponent;
@Input() gameHand!: HandContainer;
@Input() gameType!: GameType;


//    ╭───────────────╮
//    │  Data Fields  │
//    ╰───────────────╯

public pigeonMan: Subscription = new Subscription();
public ui_hand: GenericCard[] = []; // The hand of cards to be displayed in the UI

public PlayerType = PlayerType;


//    ╭────────────────╮
//    │  Construction  │
//    ╰────────────────╯

  constructor(
    private animationStation: AnimationStation,
    private battleService: BattleService,
    ) {
      
    }

    /*

    // TODO: Fix this fucking monstrosity
  ngOnInit() {
  // test() {
  
    console.log("Hand component initialized for player type: ", this.playerType);
    // this.syncHandFromInput();
    const subscriptions = [
      // First subscription: Gets the initial hand of cards
      this.battleService.ultraPigeon$.subscribe((pigeon: UltraPigeon) => {
      if (pigeon.destination.toString() == this.playerType) {
        this.ui_hand = [...this.ui_hand, ...pigeon.cards];
        console.log("Hand after receiving UltraPigeon: ", this.ui_hand);
      }
      }),
      // Second subscription: Gets cards returned from battlefield
      this.battleService.carrierPigeon$.subscribe((pigeon: Pigeon) => {
      if (pigeon.destination.toString() == this.playerType) {
        this.ui_hand = [...this.ui_hand, pigeon.card];
      }
      })
    ];

    // subscriptions.forEach(sub => this.pigeonMan.add(sub));
  }
    
  */

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['gameHand']) {
      this.syncHandFromInput();
    }
  }
    

//   ngOnChanges() {
//   if (this.gameHand) {
//     this.ui_hand = this.gameHand.cards.map(card => {
//       const newCard = new Card(this.animationStation);
//       newCard.gameCard = card;
//       return newCard;
//     });
//   }
// }


//    ╭────────────────╮
//    │  Visual Setup  │
//    ╰────────────────╯

  public applyStyles(htmlCard: HTMLElement, card: GenericCard, idx: number, count: number): object {
  // Do the nasty
    this.animationStation.applyCardHoverHighlight(htmlCard, card)

    return {
      // ...this.getSuitHighlight(card),
      ...this.animationStation.getHandArcStyleVars(idx, count)
    };
  }


//    ╭───────────────────╮
//    │  Event Listeners  │
//    ╰───────────────────╯

  public selectCard(playingCard: GenericCard): void {
    // Service gets the card from the hand
    //   and adds it to the battlefield
    this.battleService.sendCardToBattlefield(playingCard);


    // Current Hand remove card
    // TODO: Use a service to remove the card from the hand
    this.ui_hand = this.ui_hand.filter(c => c.id !== playingCard.id);
    this.gameHand.cards = this.gameHand.cards.filter(card => card.id !== playingCard.id);
  }

  private syncHandFromInput(): void {
    if (!this.gameHand) {
      return;
    }

    this.ui_hand = [...this.gameHand.cards];
  }

  public trackByCardId(_index: number, card: GenericCard): number {
    return card.id;
  }

}
