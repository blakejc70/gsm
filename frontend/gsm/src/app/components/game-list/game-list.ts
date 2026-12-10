import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { GameService } from '../../services/game.service';
import { Game } from '../../models/game';

@Component({
  selector: 'app-game-list',
  standalone: false,
  styleUrl: './game-list.scss',
  templateUrl: './game-list.html',
})
export class GameList implements OnInit {
  games$!: Observable<Game[]>;

  constructor(private gameService: GameService) {}
  ngOnInit(): void {
    this.games$ = this.gameService.getGames();
  }

  trackById(_index: number, game: Game): string {
    return game.id;
  }
}
