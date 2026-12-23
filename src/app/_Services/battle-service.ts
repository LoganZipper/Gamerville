// battle-service.ts
import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { GenericCard, Pigeon, UltraPigeon, GameState, HandContainer } from '../satchel';
import { PlayerType } from '../enum';

@Injectable({
  providedIn: 'root'
})
export class BattleService {
  public reset$ = new Subject<void>();
  public gamestate$ = new Subject<GameState>();
  public carrierPigeon$ = new Subject<Pigeon>();
  public ultraPigeon$ = new Subject<UltraPigeon>();


  public resetBattlefield(): void {
    this.reset$.next();
  }

  public sendCardToPlayer(card: GenericCard): void {
    this.carrierPigeon$.next(new Pigeon(card, PlayerType.POV));
  }

  public sendCardToBattlefield(card: GenericCard, id?: number): void {
    this.carrierPigeon$.next(new Pigeon(card, PlayerType.Battlefield, id));
  }

  public sendHandToPlayer(hand: HandContainer, destination: PlayerType): void {
    this.ultraPigeon$.next(new UltraPigeon(hand.cards, destination));
  }
}
