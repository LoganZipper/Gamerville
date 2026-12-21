import { ChangeDetectorRef, Component, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { GameState, GenericCard, HandContainer, MonoDealCard } from '../../satchel';
import { Game, GameType, MonoDealCardTitle, MonoDealCardType, PigeonDestination, PlayerType } from '../../enum';
import { Hand } from '../../hand/hand';
import { GameService } from '../../_Services/game-service';
import { BattleService } from '../../_Services/battle-service';
import { BattlefieldComponent } from '../../battlefield/battlefield';
import { CribbageScoreboard } from '../../cribbage-scoreboard/cribbage-scoreboard';
import { Modal } from '../../utilities/modal/modal';
import { CommonModule } from '@angular/common';
import { Submit } from '../../utilities/submit/submit';
import { Subscription } from 'rxjs';
import { AnimationStation } from '../../_Services/animation-station';

@Component({
  selector: 'app-monopoly-deal',
  imports: [CommonModule, Hand, BattlefieldComponent, Modal],
  templateUrl: './monopoly-deal.html',
  styleUrl: './monopoly-deal.scss'
})
export class MonopolyDeal {

  public deck: MonoDealCard[] = [];


  //    ╭────────────────╮
  //    │   Properties   │
  //    ╰────────────────╯

  // Game State
  private fuze$!: Subscription;
  private turn$!: Subscription;
  // private currentAction: Action_Cribbage = Action_Cribbage.SendCrib;

  private gameState!: GameState;

  // Shared Entities
  public commonDeck: MonoDealCard[] = [];
  public playerTurn: PlayerType = PlayerType.Opponent; // Ensure controls are locked

  // Player Entities
  @ViewChild('povRef') povHand!: HandContainer;
  @ViewChild('oppRef') oppHand!: HandContainer;

  public povPlayingCards: MonoDealCard[] = [];
  public oppPlayingCards: MonoDealCard[] = [];


  public povType: PlayerType = PlayerType.POV;
  public oppType: PlayerType = PlayerType.Opponent;

  public fuckThisBullshit: Game = Game.MonoDeal;


  // Battlefield Entities
  @ViewChildren(BattlefieldComponent) battlefields!: QueryList<BattlefieldComponent>;

  // Button
  @ViewChildren(Submit) submit!: Submit;


  public gameType: GameType = GameType.MonopolyDeal;

  // Modal Testing Variables
  public isOpen: boolean = false;
  public modalContent: string = "Start/Resume Game";
  public whoTheFckIAm: string = "Send Cards";

  //   ╭─────────────╮
  //   │ Constructor │
  //   ╰─────────────╯

  constructor (
    private battleService: BattleService,
    private gameService: GameService,
    private animationStation: AnimationStation,
    private cdr: ChangeDetectorRef ) 
  {}

  ngOnInit() {
    // this.
    this.fuze$ = this.battleService.reset$.subscribe(() => this.initializeGame());

    
     this.initializeGame();
  }

  ngAfterViewInit() {
    this.turn$ = this.battleService.gamestate$.subscribe((gamestate) => this.gameState = gamestate);
    // TODO:
    // this.pigeonKeeper = this.battleService.carrierPigeon$.subscribe((object) => this.povHand.cards.push(object.card));
  }

  ngOnDestroy() {
    this.fuze$.unsubscribe();
  }

  public initializeGame() {
    
    if(!this.gameService.isGameInProgress())
      this.gameService.initMonoDealGame();
    else
      this.gameService.resumeMonoDealGame();
        
    this.gameService.manPigeon$.subscribe((manPigeon) => {
      console.log('man pigeon received')
      this.povHand = this.gameService.getPlayerHand((this.gameService.getPovID()));
      this.oppHand = this.gameService.getPlayerHand(this.gameService.getOppID());
  
      this.povPlayingCards = this.povHand.cards;
      this.oppPlayingCards = this.oppHand.cards;
  
      this.battleService.sendHandToPlayer(new HandContainer(this.povHand.cards), PigeonDestination.POV)
      this.battleService.sendHandToPlayer(new HandContainer(this.oppHand.cards), PigeonDestination.Opponent)
  
      this.isOpen = true;
      this.cdr.markForCheck()
      this.cdr.detectChanges()
  
      this.game();
    });
  }


  private game(): void {
    this.gameService.whoseTurnIsIt().then((id) => {
      this.whoTheFckIAm = id;
      console.log(this.whoTheFckIAm);
      // wait for opponent if their turn
      // i.e. disable controls and socket.on.whatever
    });
  }

  public isSubmittable(): string {
      return this.battlefields.get(0)?.cards.length == 2 ? "" : ""
    }
  
    public sendCards(): void {
      // Take cards in Battlefield and send to server
      // Don't remove hand, rather, update hand from server response
    }
  
    // public countCards(): void {}
  
    public canSendCards(): boolean {
      return true;
      // return this.canSendCardsHelper(this.currentAction);
    }
  
    // private canSendCardsHelper(action: Action_MonoDeal): boolean {
    //   switch(action) {
    //     case Action_MonoDeal.Something:
    //       return this.battlefields.get(0)?.cards.length == Action_MonoDeal.Something;
    //     case Action_MonoDeal.Something:
    //       return this.battlefields.get(0)?.cards.length == Action_MonoDeal.Something;
  
    //     case Action_MonoDeal.Something:
    //       return this.battlefields.get(0)?.cards.length == Action_MonoDeal.Something;
  
    //       // Just in case more actions added later
    //       default:
    //         return false;
    //   }
    //   // Check battlefield
    //   // If card represents [cardAction idea]
    // }
  
  
  //    ╭───────────────────╮
  //    │  Public  Methods  │
  //    ╰───────────────────╯
  
  
    applyStyles(htmlCard: HTMLElement, card: GenericCard, idx: number, count: number): object {
      // Do the nasty
      this.animationStation.applyCardHoverHighlight(htmlCard, card)
  
      return {
        // ...this.getSuitHighlight(card),
        ...this.animationStation.getHandArcStyleVars(idx, count)
      };
    }
}
