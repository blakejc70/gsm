import { Component, Input } from '@angular/core';
import { Game } from '../../models/game';

@Component({
  selector: 'app-game-card',
  standalone: false,
  styleUrl: './game-card.scss',
  templateUrl: './game-card.html',
})

export class GameCard {
  @Input({ required: true }) game!: Game;
}
