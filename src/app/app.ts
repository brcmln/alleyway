import { Component } from '@angular/core';
import { GameBoardComponent } from './components/game-board-component/game-board-component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [GameBoardComponent],
  templateUrl: './app.html',
})
export class AppComponent {}
