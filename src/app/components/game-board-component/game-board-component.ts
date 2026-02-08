import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameService } from '../../services/game-service';
import { BallComponent } from '../ball-component/ball-component';
import { BrickComponent } from '../brick-component/brick-component';
import { GameOverComponent } from '../game-over-component/game-over-component';
import { PaddleComponent } from '../paddle-component/paddle-component';
import { ScoreComponent } from '../score-component/score-component';
import { Brick } from '../../models/brick';

@Component({
  selector: 'app-game-board',
  standalone: true,
  imports: [
    CommonModule,
    PaddleComponent,
    BallComponent,
    BrickComponent,
    ScoreComponent,
    GameOverComponent
  ],
  templateUrl: './game-board-component.html',
})
export class GameBoardComponent implements AfterViewInit {
  @ViewChild(PaddleComponent) paddle!: PaddleComponent;
  @ViewChild(BallComponent) ball!: BallComponent;
  @ViewChild('gameCanvas', { static: true }) canvas!: ElementRef<HTMLCanvasElement>;
  private ctx!: CanvasRenderingContext2D;
  bricks: Brick[] = [];
  isGameOver: boolean = false;

  constructor(private gameService: GameService) {
    this.initBricks();
  }

  ngAfterViewInit() {
    this.ctx = this.canvas.nativeElement.getContext('2d')!;
    if (!this.ctx) {
      console.error("Impossible de récupérer le contexte du canvas");
      return;
    }
    this.drawGame();
  }

  initBricks() {
    this.bricks = [];
    const brickCount = this.gameService.level$.getValue() * 32;
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < brickCount / 4; col++) {
        this.bricks.push({
          x: col * 75,
          y: row * 35 + 30,
          color: `#${Math.floor(Math.random()*16777215).toString(16)}`,
          visible: true,
          width: 75,
          height: 30,
          hit: false,
        });
      }
    }
  }

  drawGame() {
    this.ctx.clearRect(0, 0, 600, 400);

    // Dessine la raquette
    this.ctx.fillStyle = '#333';
    this.ctx.fillRect(this.paddle.positionX, 380, 100, 20);

    // Dessine la balle
    this.ctx.beginPath();
    this.ctx.arc(this.ball.positionX, this.ball.positionY, 7.5, 0, Math.PI * 2);
    this.ctx.fillStyle = '#ff0000';
    this.ctx.fill();
    this.ctx.closePath();

    // Dessine les briques
    this.bricks.forEach(brick => {
      if (brick.visible) {
        this.ctx.fillStyle = brick.color;
        this.ctx.fillRect(brick.x, brick.y, brick.width, brick.height);
        this.ctx.strokeStyle = '#000';
        this.ctx.strokeRect(brick.x, brick.y, brick.width, brick.height);
      }
    });

    requestAnimationFrame(() => this.drawGame());
  }


  onBallMove(position: {x: number, y: number}) {
    if(!this.ball) {
      console.error("Ball component not initialized yet");
      return;
    }
    if (position.y >= 400) {
      this.isGameOver = true;
      this.bricks.forEach(b => b.visible = false);
      return;
    }

    const collision = this.ball.checkCollisionWithPaddle(this.paddle.positionX, 100);
    if (collision.hit) {
      this.ball.reverseY();
      this.ball.speedX = collision.angleFactor * 5;
    }

    this.bricks.forEach(brick => {
      if (brick.visible && this.ball.checkCollisionWithBrick(brick)) {
        this.ball.reverseY();
        brick.visible = false;
        brick.hit = true;
        this.gameService.addPoints(10);
        setTimeout(() => {
          if (this.bricks.every(b => !b.visible)) {
            this.gameService.nextLevel();
            this.initBricks();
          }
        }, 0);
      }
    });
  }

  resetGame() {
    console.log("Resetting game...");
    this.gameService.resetScore();
    this.isGameOver = false;
    this.ball.positionX = 300;
    this.ball.positionY = 200;
    this.initBricks();
    this.ngAfterViewInit();
  }
}
