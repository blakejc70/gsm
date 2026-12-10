import { Component, OnInit } from '@angular/core';
import { debounceTime, distinctUntilChanged, map, Observable, startWith, Subject, switchMap } from 'rxjs';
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
  private readonly searchTerms$ = new Subject<string>();

  constructor(private gameService: GameService) {}

  ngOnInit(): void {
    this.games$ = this.searchTerms$.pipe(
      map((query) => query.trim()),
      debounceTime(300),
      distinctUntilChanged(),
      startWith(''),
      switchMap((query) => this.gameService.search(query))
    );
  }

  onSearch(query: string): void {
    this.searchTerms$.next(query);
  }

  trackById(_index: number, game: Game): string {
    return game.id;
  }
}
