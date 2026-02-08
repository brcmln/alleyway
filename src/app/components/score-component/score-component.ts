import { Component } from '@angular/core';
import { GameService } from '../../services/game-service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-score',
  standalone: true,
  templateUrl: './score-component.html',
  imports: [AsyncPipe]
})
export class ScoreComponent {
  score$: any;
  level$: any;
  
  constructor(private gameService: GameService) {this._init();}
  

  private _init() {
    this.score$ = this.gameService.score$;
    this.level$ = this.gameService.level$;
  }

}
