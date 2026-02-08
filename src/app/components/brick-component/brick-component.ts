import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-brick',
  standalone: true,
  templateUrl: './brick-component.html',
})
export class BrickComponent {
  @Input() positionX: number = 0;
  @Input() positionY: number = 0;
  @Input() color: string = '#0095DD';
  @Input() visible: boolean = true;
  @Input() hit: boolean = false;
}
