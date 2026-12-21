// test-game.ts

import { CommonModule } from '@angular/common';
import { Component, QueryList, ViewChildren } from '@angular/core';
import { Hand } from '../../hand/hand';
import { BattlefieldComponent } from '../../battlefield/battlefield';
import { BattleService } from '../../_Services/battle-service';
import { DeckService } from '../../_Services/deck-service';
import { AnimationStation } from '../../_Services/animation-station';
import { Subscription } from 'rxjs';
import { GameState, GenericCard, HandContainer, PlayingCard } from '../../satchel';
import { DeckType, Game, PigeonDestination, PlayerType } from '../../enum';
import { CribbageScoreboard } from "../../cribbage-scoreboard/cribbage-scoreboard";
import { Submit } from "../../utilities/submit/submit";
import { Modal } from '../../utilities/modal/modal';
import { GameService } from '../../_Services/game-service';

@Component({
  selector: 'app-cribbage',
  imports: [CommonModule, Hand, BattlefieldComponent, CribbageScoreboard, Modal],
  templateUrl: './cribbage.html',
  styleUrl: './cribbage.scss'
})
export class Cribbage {


///////
//

constructor(
  private battleService: BattleService,
  private deckService: DeckService,
  private animationStation: AnimationStation,
  private gameService: GameService) {

  }

  //    ╭────────────────╮
  //    │   Properties   │
  //    ╰────────────────╯

  // Game State
  private fuze$!: Subscription;
  private turn$!: Subscription;
  private gameInitPromise: Promise<void> | null = null;

  private gameState!: GameState;

  // Shared Entities
  public commonDeck: PlayingCard[] = [];
  public playerTurn: PlayerType = PlayerType.Opponent; // Ensure controls are locked

  // Player Entities
  public povHand: HandContainer = new HandContainer();
  public oppHand: HandContainer = new HandContainer();

  public povPlayingCards: GenericCard[] = [];
  public oppPlayingCards: GenericCard[] = [];


  public povType: PlayerType = PlayerType.POV;
  public oppType: PlayerType = PlayerType.Opponent;

  public fuckThisBullshit: Game = Game.Cribbage;

  // Modal Testing Variables
  public isOpen: boolean = false;
  private gameInitialized: boolean = false;
  public modalContent: string = "Start/Resume Game";
  public whoTheFckIAm: string = "fuck_you";


  // Battlefield Entities
  @ViewChildren(BattlefieldComponent) battlefields!: QueryList<BattlefieldComponent>;

  // Button
  @ViewChildren(Submit) submit!: Submit;


  //    ╭───────────────────╮
  //    │   Core  Methods   │
  //    ╰───────────────────╯


  ngOnInit() {
    this.fuze$ = this.battleService.reset$.subscribe(() => void this.initializeGame());
    void this.initializeGame();
  }

  ngOnChanges() {
  }

  ngAfterViewInit() {
    // TODO: Figure out what the fuck my high ass was thinking this was supposed to be used for
    this.turn$ = this.battleService.gamestate$.subscribe((gamestate) => this.gameState = gamestate);
    // this.pigeonKeeper = this.battleService.carrierPigeon$.subscribe((object) => this.povHand.cards.push(object.card));
  }

  ngOnDestroy() {
    this.fuze$.unsubscribe();
    this.turn$.unsubscribe();
  }

  public gofuckme(): void {
    void this.initializeGame();
  }

  public sendCards(): void {
    console.log('Sending cards from Cribbage component...');
    this.gameService.sendCards(this.battlefields.get(0)?.cards || []);
  }

  private async initializeGame(): Promise<void> {
     if (this.gameInitPromise) {
      return this.gameInitPromise;
    }

    this.gameInitPromise = this.startGame();
    return this.gameInitPromise.finally(() => {
      this.gameInitPromise = null;
    });
  }

  private async startGame(): Promise<void> {
    console.log("Initializing Cribbage Game...");
    // this.deckService.selectedDeck = DeckType.Standard; //Ensure full deck
    // const hands = this.deckService.prepareNewGame();
    // TODO: Backend determines who gets dealt first
    //          - also determined by type of game
    const gameHands = await this.gameService.initTestGame();
    console.log('Game Hands received from GameService:', gameHands);

    this.povHand = gameHands.povHand;
    this.oppHand = gameHands.oppHand;

    this.povPlayingCards = this.povHand.cards;
    this.oppPlayingCards = this.oppHand.cards;

    this.isOpen = true;
    this.gameInitialized = true;

    // this.game();
  }

  private game(): void {
    this.gameService.whoseTurnIsIt().then((id) => {
      this.whoTheFckIAm = id;
      console.log(this.whoTheFckIAm);
      // wait for opponent if their turn
    });

  }


  public isSubmittable(): string {
    return this.battlefields.get(0)?.cards.length == 2 ? "" : ""
  }


//    ╭───────────────────╮
//    │  Public  Methods  │
//    ╰───────────────────╯


  applyStyles(htmlCard: HTMLElement, card: PlayingCard, idx: number, count: number): object {
    // Do the nasty
    this.animationStation.applyCardHoverHighlight(htmlCard, card)

    return {
      // ...this.getSuitHighlight(card),
      ...this.animationStation.getHandArcStyleVars(idx, count)
    };
  }
}
