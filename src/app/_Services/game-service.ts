import { _GAME_DATA_, _HANDSHAKE_, _INIT_MONO_DEAL_GAME_, _INIT_TEST_GAME_, GamePigeon, HandContainer, ManPigeon } from '../satchel';
import { Injectable } from '@angular/core';
import { Game } from '../enum';
import { Subject } from 'rxjs';
import { io } from 'socket.io-client';
import { LobbyService } from './lobby-service';

@Injectable({
  providedIn: 'root'
})
export class GameService {

  //    ╭────────────────╮
  //    │   Properties   │
  //    ╰────────────────╯

  private socket = io('http://localhost:3000');
  private pendingHandshakeID: string | null = null;
  private initTestGamePromise: Promise<{ povHand: HandContainer; oppHand: HandContainer }> | null = null;
  private initMonoDealGamePromise: Promise<{ povHand: HandContainer; oppHand: HandContainer }> | null = null;

  private uid: string = '0000'; // Default until set by server
  private playerIDs: string[] = [];
  private playerHands: Map<string, HandContainer> = new Map();

  private currentGame: Game | null = null;
  private gameInProgress: boolean = false;

  public gamePigeon$ = new Subject<GamePigeon>();
  public manPigeon$ = new Subject<ManPigeon>();


  constructor(private lobbyService: LobbyService) {
    this.uid = this.lobbyService.getPovID();

    this.socket.on('connect', () => {
      if (this.pendingHandshakeID) {
        console.log('Socket reconnected, sending handshake with ID:', this.pendingHandshakeID);
        this.socket.emit(_HANDSHAKE_, this.pendingHandshakeID);
      }
    });

    this.socket.on(_GAME_DATA_, (data: any) => {
      console.log('Game data received from server:', data);
      data.forEach((entry: { id: string; hand: HandContainer }) => {
        this.setPlayerHand(entry.id, entry.hand);
        console.log(`Hand for player ${entry.id} set:`, entry.hand);
      });
      this.manPigeon$.next(new ManPigeon(true));
    });
  }

  //    ╭─────────────────╮
  //    │   BIG Methods   │
  //    ╰─────────────────╯

  public initMonoDealGame(): Promise<{ povHand: HandContainer; oppHand: HandContainer }> {
    if (this.initMonoDealGamePromise) {
      return this.initMonoDealGamePromise;
    }

    this.currentGame = Game.MonoDeal;
    this.gameInProgress = true;
    this.gamePigeon$.next(new GamePigeon(Game.MonoDeal));
    this.playerIDs = [this.uid, 'OPP2'];

    this.initTestGamePromise = new Promise((resolve) => {
      this.socket.once(_GAME_DATA_, (data: any) => {
        console.log('Game data received from server:', data);
        data.forEach((entry: { id: string; hand: HandContainer }) => {
          this.setPlayerHand(entry.id, entry.hand);
          console.log(`Hand for player ${entry.id} set:`, entry.hand);
        });

        const povHand = this.getPlayerHand(this.uid);
        const oppHand = this.getPlayerHand('OPP1');

        this.manPigeon$.next(new ManPigeon(true));
        this.initTestGamePromise = null;
        resolve({ povHand, oppHand });
      });

      this.socket.emit(_INIT_MONO_DEAL_GAME_, this.playerIDs);
    });

    return this.initTestGamePromise;
  }

  public initTestGame(): Promise<{ povHand: HandContainer; oppHand: HandContainer }> {
    if (this.initTestGamePromise) {
      return this.initTestGamePromise;
    }

    this.currentGame = Game.Cribbage;
    this.gameInProgress = true;
    this.gamePigeon$.next(new GamePigeon(Game.Cribbage));
    this.playerIDs = [this.uid, 'OPP1'];

    this.initTestGamePromise = new Promise((resolve) => {
      this.socket.once(_GAME_DATA_, (data: any) => {
        console.log('Game data received from server:', data);
        data.forEach((entry: { id: string; hand: HandContainer }) => {
          this.setPlayerHand(entry.id, entry.hand);
          console.log(`Hand for player ${entry.id} set:`, entry.hand);
        });

        const povHand = this.getPlayerHand(this.uid);
        const oppHand = this.getPlayerHand('OPP1');

        this.manPigeon$.next(new ManPigeon(true));
        this.initTestGamePromise = null;
        resolve({ povHand, oppHand });
      });

      this.socket.emit(_INIT_TEST_GAME_, this.playerIDs);
    });

    return this.initTestGamePromise;
  }

  public playerInit(storedID: string): void {
    this.pendingHandshakeID = storedID;
    this.uid = storedID;
    this.lobbyService.setPovID(storedID);

    if (this.socket.connected) {
      this.socket.emit(_HANDSHAKE_, storedID);
    }
  }

  // This method is bad but I'm an idiot
  public gimmeTheFuckingSocket() {
    return this.socket;
  }

  //    ╭────────────────────╮
  //    │   Public Methods   │
  //    ╰────────────────────╯

  public setGame(game: Game): void {
    this.gamePigeon$.next(new GamePigeon(game));
  }

  public setSoloPlayerID(id: string): void {
    this.playerIDs = [id];
    this.uid = id;
    this.pendingHandshakeID = id;
  }

  public setPlayerHand(playerID: string, hand: HandContainer): void {
    this.playerHands.set(playerID, hand);
  }

  public setPlayerIDs(ids: string[]): void {
    this.playerIDs = ids;
  }

  public getPovID(): string {
    return this.uid;
  }

  public getPlayerHand(playerID: string): HandContainer {
    console.log(`Getting hand for player ${playerID}:`, this.playerHands.get(playerID));
    return this.playerHands.get(playerID) ?? new HandContainer();
  }

  public getAllPlayers() {
    return this.playerHands;
  }

   public isItMyTurn(): boolean {
    return true; // Placeholder return value
  }

  public whoseTurnIsIt(): Promise<string> {
    return new Promise((resolve) => {
      this.socket.emit('getCurrentPlayer', this.playerIDs).once('currentPlayer', (currentPlayerID: string) => {
        console.log('Current player ID received from server:', currentPlayerID);
        resolve(currentPlayerID);
      });
    });
  }

  public sendCards(cards: any[]): void {
    console.log('Sending cards to server:', cards);
    this.socket.emit('playerCards', { playerID: this.uid, cards: cards }).once('cardsReceived', () => {
      console.log('waiting for opponent...');
    }).once(`TurnEnd`, () => {
      // Update board with opponent's cards
      console.log('Your turn again!');
    });

    //${this.playerIDs[0]}TurnEnd
  }


  //    ╭─────────────────────╮
  //    │   Private Methods   │
  //    ╰─────────────────────╯

  private reset() {
    this.playerHands.clear();
    this.currentGame = null;
    this.gameInProgress = false;
  }
}
