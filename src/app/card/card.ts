import { AnimationStation } from '../_Services/animation-station';
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GenericCard, PlayingCard } from '../satchel';
import { CardFace } from "../card-face/card-face";
import { GameType, MonoDealCardType } from '../enum';
import { MonopolyDealCardFace } from '../monopoly-deal-card-face/monopoly-deal-card-face';

@Component({
  selector: 'app-card',
  imports: [CommonModule, CardFace, MonopolyDealCardFace],
  templateUrl: './card.html',
  styleUrl: './card.scss'
})
export class Card {


  //    ╭───────────────╮
  //    │  Data Fields  │
  //    ╰───────────────╯

  @Input() uiCard!: Card;
  @Input() gameCard!: GenericCard;

  @Input() positionInfo!: { i: number, c: number };
  @Input() isPlayer: boolean = false;

  @Input() gameType!: GameType;

  public Standard = GameType.Standard;
  public MonopolyDeal = GameType.MonopolyDeal;


  //    ╭────────────────╮
  //    │  Construction  │
  //    ╰────────────────╯

  constructor(private animationStation: AnimationStation) {
    // console.log("Card component initialized with card: ", this.gameCard);
  }

  ngOnInit() {
    // console.log("Card component initialized with card: ", this.gameCard);
    // console.log("Card component initialized with game type: ", this.gameType);
  }


  //    ╭────────────────╮
  //    │  Visual Setup  │
  //    ╰────────────────╯

  public getCardStylingClass(): string {
    if (this.gameType === GameType.MonopolyDeal) {
      switch (this.gameCard.suit) {
        case (MonoDealCardType.Property):
          return 'md-property';
        case (MonoDealCardType.Action):
          return 'md-action';
        case (MonoDealCardType.Money):
          return 'md-money';
        case (MonoDealCardType.Rent):
          return 'md-rent';
      } 
    }

    return '';
  }

  public applyStyles(htmlCard: HTMLElement, card: GenericCard, idx: number, count: number): object {
    if(!this.isPlayer) return {};

    // Do the nasty
    this.animationStation.applyCardHoverHighlight(htmlCard, card)

    return {
      // ...this.getSuitHighlight(card),
      ...this.animationStation.getHandArcStyleVars(idx, count)
    };
  }
}
