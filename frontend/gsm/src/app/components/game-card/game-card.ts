import { Component, Input } from '@angular/core';
import { Game } from '../../models/game';
import { Router } from '@angular/router';

@Component({
  selector: 'app-game-card',
  standalone: false,
  styleUrl: './game-card.scss',
  templateUrl: './game-card.html',
})

export class GameCard {

  constructor(private router: Router) {}
  
  @Input({ required: true }) game!: Game;

  onCreateServerClick(): void {
    this.router.navigate(['/games/create']);
  }
}
