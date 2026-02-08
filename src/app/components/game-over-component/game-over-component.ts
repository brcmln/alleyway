import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-game-over',
  standalone: true,
  templateUrl: './game-over-component.html',
})
export class GameOverComponent {
  @Output() restart = new EventEmitter<void>();

  onRestart(event: Event) {
    console.log("Restarting game emitter...");
    this.restart.emit();
  }
}
