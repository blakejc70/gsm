import { Injectable } from '@angular/core';
import { delay, Observable, of } from 'rxjs';
import { Game } from '../models/game';

const MOCK_GAMES: Game[] = [
    {
        id: 'minecraft',
        name: 'Minecraft',
        description: 'Java edition survival, creative, modded.',
        defaultPort: 25565,
        accent: '#4caf50'
    },
    {
        id: 'rust',
        name: 'Rust',
        description: 'Hardcore multiplayer survival with wipe cycles.',
        defaultPort: 28015,
        accent: '#d84315'
    },
    {
        id: 'dayz',
        name: 'DayZ',
        description: 'Open-world zombie survival with mod support.',
        defaultPort: 2302,
        accent: '#607d8b'
    }
];

@Injectable({ providedIn: 'root' })
export class GameService {
    getGames(): Observable<Game[]> {
        return of(MOCK_GAMES).pipe(delay(300));
    }
}