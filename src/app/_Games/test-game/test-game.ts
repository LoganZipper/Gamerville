// test-game.ts
import { CommonModule } from '@angular/common';
import { Component, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { HandContainer, PlayingCard } from '../../satchel';
import { BattlefieldComponent } from "../../battlefield/battlefield";
import { BattleService } from '../../_Services/battle-service';
import { Observable, of, Subscription } from 'rxjs';
import { DeckService } from '../../_Services/deck-service';
import { AnimationStation } from '../../_Services/animation-station';
import { PigeonDestination, PlayerType } from '../../enum';
import { Hand } from '../../hand/hand';
import { GameService } from '../../_Services/game-service';
import { LobbyService } from '../../_Services/lobby-service';
import { debug } from 'console';

@Component({
  selector: 'app-test-game',
  imports: [CommonModule, BattlefieldComponent, Hand],
  templateUrl: './test-game.html',
  styleUrls: ['./test-game.scss']
})
export class TestGameComponent implements OnInit {

constructor(
  private battleService: BattleService,
  private deckService: DeckService,
  private animationStation: AnimationStation,
  private lobbyService: LobbyService,
  private gameService: GameService,) {}

  //    ╭────────────────╮
  //    │   Properties   │
  //    ╰────────────────╯
  
  // Battlefield Entities
  @ViewChildren(BattlefieldComponent) battlefields!: QueryList<BattlefieldComponent>;

  // Player Entities
  // @ViewChild('povRef') povHand!: Hand;
  // @ViewChild('oppRef') oppHand!: Hand;
  public povType: PlayerType = PlayerType.POV;
  public oppType: PlayerType = PlayerType.Opponent;
  public povHand!: HandContainer;
  public oppHand!: HandContainer;


  // Game State
  private pigeonKeeper: Subscription | null = null;
  private gameInitPromise: Promise<void> | null = null;

  public gameReady: boolean = false;


  //    ╭───────────────────╮
  //    │   Core  Methods   │
  //    ╰───────────────────╯


  ngOnInit() {
    debugger;
    console.log("TestGameComponent initialized.");
    this.battleService.reset$.subscribe(() => void this.initializeGame());
    void this.initializeGame();
  }

  ngOnDestroy() {
    this.battleService.reset$.unsubscribe();
  }

  private async initializeGame(): Promise<void> {
    if (this.gameReady) {
      return;
    }

    if (this.gameInitPromise) {
      return this.gameInitPromise;
    }

    this.gameInitPromise = this.startGame();
    return this.gameInitPromise.finally(() => {
      this.gameInitPromise = null;
    });
  }

  private async startGame(): Promise<void> {
    const gameHands = await this.gameService.initTestGame();

    this.povHand = gameHands.povHand;
    this.lobbyService.addOpponent('OPP1');
    this.oppHand = gameHands.oppHand;

    console.log("Pov Hand: ", this.povHand);
    console.log("Opp Hand: ", this.oppHand);

    console.log("Sent hands to players via BattleService.");
    this.gameReady = true;
    console.log(this.gameReady);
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
