import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Game } from '../enum';
import { GameService } from '../_Services/game-service';
import { ChangeDetectorRef, Component, Inject, NgZone, PLATFORM_ID } from '@angular/core';
import { _GENERATE_, LOCAL_ID, DEFAULT_USER } from '../satchel';
import { LobbyService } from '../_Services/lobby-service';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
  public id: string = DEFAULT_USER; // Use existing or server will provide on connect
  public numberOfSlots = 0;

  constructor(private gameService: GameService,
    private lobbyService: LobbyService,
    private zone: NgZone,
    private cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: object) {}

  ngOnInit() {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.id = localStorage.getItem(LOCAL_ID) || this.id;
    console.log('Header initialized with ID:', this.id);
    this.gameService.playerInit(this.id);

    this.gameService.gimmeTheFuckingSocket().on(_GENERATE_, (id: string) => {
      this.zone.run(() => {
        localStorage.setItem(LOCAL_ID, id);
        this.id = id;
        this.gameService.setSoloPlayerID(id);
        this.lobbyService.setPovID(id);
        this.cdr.markForCheck();
      });
    });
  }

  public getNumberOfSlots(): number {
    const navItems = document.getElementsByName('nav-item');
    this.numberOfSlots = navItems.length;
    return this.numberOfSlots;
  }

  public setCurrentGame(game: string): void {
    window.location.href = `/${game}`;
    switch (game) {
      case Game.Home       : return this.gameService.setGame(Game.Home);
      case Game.Cribbage   : return this.gameService.setGame(Game.Cribbage);
      case Game.Euchre     : return this.gameService.setGame(Game.Euchre);
      case Game.Experiment : return this.gameService.setGame(Game.Experiment);
      case Game.MonoDeal   : return this.gameService.setGame(Game.MonoDeal);
    }
  }
}
