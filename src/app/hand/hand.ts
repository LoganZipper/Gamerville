import { GameType, PlayerType } from './../enum';
import { BattleService } from '../_Services/battle-service';
import { AnimationStation } from '../_Services/animation-station';
import { Component, Input } from '@angular/core';
import { GenericCard, Pigeon, UltraPigeon, HandContainer } from '../satchel';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { Card } from "../card/card";
import { GameService } from '../_Services/game-service';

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
public ui_hand: Card[] = []; // The hand of cards to be displayed in the UI

public PlayerType = PlayerType;


//    ╭────────────────╮
//    │  Construction  │
//    ╰────────────────╯

  constructor(
    private animationStation: AnimationStation,
    private battleService: BattleService,
    private gameService: GameService
    ) {
      console.log("HEY WHAT THE FUCK");
    }


  ngOnInit() {
    console.log("Hand component initialized for player type: ", this.playerType);
    console.log(this.gameHand)    

    this.ui_hand = this.gameHand.cards.map(card => {
       const newCard = new Card(this.animationStation);
        newCard.gameCard = card;
        return newCard;
    });

    // const subscriptions = [
    //   // First subscription: Gets the initial hand of cards
      
    //   this.battleService.ultraPigeon$.subscribe((pigeon: UltraPigeon) => {
    //     console.log('testing')
    //   if (pigeon.destination.toString() == this.playerType) {
    //     this.ui_hand = [...this.ui_hand].concat(...pigeon.cards.map(card => {
    //     const newCard = new Card(this.animationStation);
    //     newCard.gameCard = card;
    //     return newCard;
    //     }));
    //   }
    //   }),
    //   // Second subscription: Gets cards returned from battlefield
      this.battleService.carrierPigeon$.subscribe((pigeon: Pigeon) => {
      if (pigeon.destination.toString() == this.playerType) {
        const newCard = new Card(this.animationStation);
        newCard.gameCard = pigeon.card;
        this.ui_hand = [...this.ui_hand].concat(newCard);
      }
      })
    // ];

    // subscriptions.forEach(sub => this.pigeonMan.add(sub));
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

  public selectCard(card: GenericCard): void {
    // Service gets the card from the hand
    //   and adds it to the battlefield
    this.battleService.sendCardToBattlefield(card);


    // Current Hand remove card
    // TODO: Use a service to remove the card from the hand
    this.ui_hand = this.ui_hand.filter(c => c.gameCard.id !== card.id);
  }


  public trackByCardId(_index: number, card: GenericCard): number {
    return card.id;
  }

}
