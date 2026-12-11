import { FormArray, FormControl, FormGroup, NonNullableFormBuilder, Validators } from '@angular/forms';
import { GameId, DayZSettings, MinecraftSettings, RustSettings } from './game';
import { MOCK_DEFAULT_SETTINGS } from '../mocks/games.mock';

// type to convert a plain interface into an Angular FormGroup type
export type ToFormGroup<T> = FormGroup<{
  [K in keyof T]: T[K] extends Array<infer U>
    ? FormArray<FormControl<U>>
    : FormControl<T[K]>;
}>;

// use ToFormGroup<T> type to create our game FormGroups
export type DayZSettingsForm = ToFormGroup<DayZSettings>;
export type MinecraftSettingsForm = ToFormGroup<MinecraftSettings>;
export type RustSettingsForm = ToFormGroup<RustSettings>;

export type GameSettingsForm = 
  | DayZSettingsForm
  | MinecraftSettingsForm
  | RustSettingsForm;

export function createModControl(fb: NonNullableFormBuilder, modId = '') {
  return fb.control(modId, [Validators.required, Validators.pattern(/^\d+$/)]);
}

export function buildGameSettingsGroup(
  fb: NonNullableFormBuilder,
  gameId: GameId): GameSettingsForm {
  
  switch(gameId) {
    case 'dayz': {
      const defaults = MOCK_DEFAULT_SETTINGS.dayz;

      return fb.group({
        map: fb.control<DayZSettings['map']>(defaults.map, Validators.required),
        maxPlayers: [defaults.maxPlayers, [Validators.required, Validators.min(1), Validators.max(127)]],
        perspective: fb.control<DayZSettings['perspective']>(defaults.perspective, Validators.required),
        timeAcceleration: [defaults.timeAcceleration, [Validators.required, Validators.min(1), Validators.max(64)]],
        mods: fb.array(defaults.mods.map((id) => createModControl(fb, id)))
      });
    }

    case 'minecraft': {
      const defaults = MOCK_DEFAULT_SETTINGS.minecraft;

      return fb.group({
        version: [defaults.version, [Validators.required, Validators.pattern(/^\d+\.\d+(\.\d+)?$/)]],
        difficulty: fb.control<MinecraftSettings['difficulty']>(defaults.difficulty, Validators.required),
        gameMode: fb.control<MinecraftSettings['gameMode']>(defaults.gameMode, Validators.required),
        maxPlayers: [defaults.maxPlayers, [Validators.required, Validators.min(1), Validators.max(500)]],
        pvp: [defaults.pvp],
        seed: [defaults.seed],
      });
    }

    case 'rust': {
      const defaults = MOCK_DEFAULT_SETTINGS.rust;

      return fb.group({
        mapSize: [defaults.mapSize, [Validators.required, Validators.min(1000), Validators.max(6000)]],
        seed: [defaults.seed, [Validators.required, Validators.min(1), Validators.max(2147483647)]],
        wipeSchedule: fb.control<RustSettings['wipeSchedule']>(defaults.wipeSchedule, Validators.required),
        maxPlayers: [defaults.maxPlayers, [Validators.required, Validators.min(1), Validators.max(500)]],
        decayUpkeep: [defaults.decayUpkeep, [Validators.required, Validators.min(0), Validators.max(5)]],
      });
    }
  }
  
}