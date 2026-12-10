export type GameId = 'minecraft' | 'rust' | 'dayz';

export interface Game {
  id: GameId;
  name: string;
  description: string;
  defaultPort: number;
  accent: string;
}
