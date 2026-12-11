import { Game, GameId, MinecraftSettings, RustSettings, DayZSettings } from '../models/game';

export const MOCK_GAMES: Game[] = [
    {
    id: 'minecraft',
    name: 'Minecraft (Java Edition)',
    description: 'Vanilla or modded survival multiplayer worlds with customizable world generation.',
    defaultPort: 25565,
    accent: '#22c55e', // Emerald green
  },
  {
    id: 'rust',
    name: 'Rust',
    description: 'Procedural island survival with configurable map seeds, sizes, and wipe schedules.',
    defaultPort: 28015,
    accent: '#ef4444', // Rust red-orange
  },
  {
    id: 'dayz',
    name: 'DayZ',
    description: 'Hardcore post-Soviet survival supporting official maps and Steam Workshop mod lists.',
    defaultPort: 2302,
    accent: '#eab308', // Hazard yellow
  },
];

export const MOCK_DEFAULT_SETTINGS: {
  minecraft: MinecraftSettings;
  rust: RustSettings;
  dayz: DayZSettings;
} = {
  minecraft: {
    version: '1.21.4',
    difficulty: 'normal',
    gameMode: 'survival',
    maxPlayers: 20,
    pvp: true,
    seed: '' // Blank triggers random world seed on server boot
  },
  rust: {
    mapSize: 3500,
    seed: 133742069,
    wipeSchedule: 'monthly',
    maxPlayers: 100,
    decayUpkeep: 1.0
  },
  dayz: {
    map: 'chernarusplus',
    maxPlayers: 60,
    perspective: 'both',
    timeAcceleration: 4,
    mods: [
      '1559212036', // CF (Community Framework)
      '1564026768', // Community-Online-Tools
    ]
  },
};