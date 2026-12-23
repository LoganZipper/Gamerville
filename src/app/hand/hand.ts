import { GameType, PlayerType } from './../enum';
import { BattleService } from '../_Services/battle-service';
import { AnimationStation } from '../_Services/animation-station';
import { Component, Input, SimpleChanges } from '@angular/core';
import { HandContainer, GenericCard, Pigeon, UltraPigeon } from '../satchel';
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
  public isSynced: boolean = false;

  public PlayerType = PlayerType;


  //    ╭────────────────╮
  //    │  Construction  │
  //    ╰────────────────╯

  constructor(
    private animationStation: AnimationStation,
    private battleService: BattleService,
  ) {}

  ngOnInit() {
    // Get Starting Hand
    this.battleService.ultraPigeon$.subscribe((pigeon: UltraPigeon) => {
      console.log('ULTRA PIGEON INBOUND')
      if(pigeon.destination == this.playerType) {
        this.ui_hand = [...this.ui_hand].concat(...pigeon.cards);
      }
    })

    // Receieve Cards from Battlefield
    this.battleService.carrierPigeon$.subscribe((pigeon: Pigeon) => {
      if(pigeon.destination == this.playerType)
        this.ui_hand?.push(pigeon.card)
      })
  }

  // ngOnChanges(changes: SimpleChanges): void {
  //   if (changes['gameHand']) {
  //     this.syncHandFromInput();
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
    this.ui_hand = this.ui_hand?.filter(c => c.id !== playingCard.id);
    // this.gameHand.cards = this.gameHand.cards.filter(card => card.id !== playingCard.id);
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
