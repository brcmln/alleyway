import { Component, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { Brick } from '../../models/brick';

@Component({
  selector: 'app-ball',
  standalone: true,
  templateUrl: './ball-component.html',
})
export class BallComponent implements OnInit, OnDestroy {
  @Output() positionChange = new EventEmitter<{x: number, y: number}>();
  positionX: number = 300;
  positionY: number = 200;
  speedX: number = 2;
  speedY: number = -2;
  private animationId: number = 0;
  private radius: number = 7.5;
  private gameWidth: number = 600;
  private gameHeight: number = 400;

  ngOnInit() {
    this.animate();
  }

  ngOnDestroy() {
    cancelAnimationFrame(this.animationId);
  }

  animate() {
    this.positionX += this.speedX;
    this.positionY += this.speedY;

    // Limites horizontales
    if (this.positionX <= 0 || this.positionX >= 585) { // 585 = 600 - 15 (rayon de la balle)
      this.speedX *= -1;
    }
    // Limite haute
    if (this.positionY <= 0) { // 0 = limite haute du canvas
      this.speedY *= -1;
    }

    this.positionChange.emit({x: this.positionX, y: this.positionY});
    this.animationId = requestAnimationFrame(() => this.animate());
  }


  reverseX() { this.speedX *= -1; }
  reverseY() { this.speedY *= -1; }

  checkCollisionWithPaddle(paddleX: number, paddleWidth: number): { hit: boolean, angleFactor: number } {
    const paddleCenter = paddleX + paddleWidth / 2;
    const distanceFromCenter = this.positionX - paddleCenter;
    const angleFactor = distanceFromCenter / (paddleWidth / 2);

    return {
      hit: this.positionY + this.radius >= 380 &&
           this.positionX + this.radius >= paddleX &&
           this.positionX - this.radius <= paddleX + paddleWidth,
      angleFactor
    };
  }

  checkCollisionWithBrick(brick: Brick): boolean {
    return this.positionY - this.radius <= brick.y + brick.height &&
           this.positionY + this.radius >= brick.y &&
           this.positionX + this.radius >= brick.x &&
           this.positionX - this.radius <= brick.x + brick.width;
  }
}
