import { Component, HostListener, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-paddle',
  standalone: true,
  templateUrl: './paddle-component.html',
})
export class PaddleComponent implements OnInit, OnDestroy {
  positionX: number = 250;
  private speed: number = 8; // Vitesse de déplacement
  private gameWidth: number = 600;
  private paddleWidth: number = 100;
  private isMovingLeft: boolean = false;
  private isMovingRight: boolean = false;
  private animationId: number = 0;

  ngOnInit() {
    this.animate();
  }

  ngOnDestroy() {
    cancelAnimationFrame(this.animationId);
  }

  @HostListener('document:keydown', ['$event'])
  handleKeyDown(event: KeyboardEvent) {
    if (event.key === 'ArrowLeft') {
      this.isMovingLeft = true;
    }
    if (event.key === 'ArrowRight') {
      this.isMovingRight = true;
    }
  }

  @HostListener('document:keyup', ['$event'])
  handleKeyUp(event: KeyboardEvent) {
    if (event.key === 'ArrowLeft') {
      this.isMovingLeft = false;
    }
    if (event.key === 'ArrowRight') {
      this.isMovingRight = false;
    }
  }

  animate() {
    if (this.isMovingLeft && this.positionX > 0) {
      this.positionX = Math.max(0, this.positionX - this.speed);
    }
    if (this.isMovingRight && this.positionX < this.gameWidth - this.paddleWidth) {
      this.positionX = Math.min(this.gameWidth - this.paddleWidth, this.positionX + this.speed);
    }
    this.animationId = requestAnimationFrame(() => this.animate());
  }
}
