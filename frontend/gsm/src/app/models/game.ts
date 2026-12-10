export type GameId = 'minecraft' | 'rust' | 'dayz';

export interface Game {
  id: GameId;
  name: string;
  description: string;
  defaultPort: number;
  accent: string;
}

export interface MinecraftSettings {
  version: string;
  difficulty: 'peaceful' | 'easy' | 'normal' | 'hard';
  gameMode: 'survival' | 'creative' | 'adventure' | 'spectator';
  maxPlayers: number;
  pvp: boolean;
  seed: string;
}

export interface RustSettings {
  mapSize: number; // Typically 1000 - 6000
  seed: number; // 1 - 2147483647
  wipeSchedule: 'weekly' | 'biweekly' | 'monthly';
  maxPlayers: number;
  decayUpkeep: number; // Multiplier (e.g., 1.0 = vanilla, 0.5 = half upkeep)
}

export interface DayzSettings {
  map: 'chernarusplus' | 'enoch' | 'sakhal';
  maxPlayers: number;
  perspective: 'both' | 'firstPersonOnly';
  timeAcceleration: number; // 1x to 64x
  mods: string[]; // Steam Workshop IDs
}

export type ServerConfig = 
  | { gameId: 'minecraft'; serverName: string; port: number; settings: MinecraftSettings }
  | { gameId: 'rust'; serverName: string; port: number; settings: RustSettings }
  | { gameId: 'dayz'; serverName: string; port: number; settings: DayzSettings };
