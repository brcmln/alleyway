import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class GameService {
  score$ = new BehaviorSubject<number>(0);

  level$ = new BehaviorSubject<number>(1);

  addPoints(points: number) {
    this.score$.next(this.score$.value + points);
  }

  resetScore() {
    this.score$.next(0);
  }

  nextLevel() {
    this.level$.next(this.level$.value + 1);
  }
}
