import { Component } from '@angular/core';
import { Board } from './board/board';

@Component({
  imports: [Board],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
}
