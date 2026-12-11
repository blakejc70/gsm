import { Component, OnDestroy, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { 
  AbstractControl, AsyncValidatorFn,
  FormArray, FormControl, FormGroup, 
  NonNullableFormBuilder, ReactiveFormsModule,
  ValidationErrors,Validators
} from '@angular/forms';
import { Observable, of, Subject, takeUntil, timer } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { Game, GameId, ServerConfig } from '../../models/game';
import { MOCK_GAMES } from '../../mocks/games.mock';
import { 
  buildGameSettingsGroup, createModControl,
  DayZSettingsForm, MinecraftSettingsForm, RustSettingsForm,
  GameSettingsForm } from '../../models/server-form.models';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-server',
  standalone: false,
  styleUrl: './create-server.scss',
  templateUrl: './create-server.html',
})
export class CreateServer implements OnInit, OnDestroy {
  private readonly games: Game[] = MOCK_GAMES;
  private readonly destroy$ = new Subject<void>();

  serverForm!: FormGroup<{
    serverName: FormControl<string>;
    gameId: FormControl<GameId>;
    port: FormControl<number>;
    settings: GameSettingsForm;
  }>;

  constructor(private fb: NonNullableFormBuilder, private router: Router) {}

  ngOnInit(): void {
    this.initForm();
    this.listenToGameChanges();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private initForm(): void {
    this.serverForm = new FormGroup({
      serverName: this.fb.control('', {
        validators: [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(32),
          Validators.pattern(/^[a-zA-Z0-9-_ ]+$/)
        ],
        asyncValidators: [this.serverNameTakenValidator()]
      }),
      gameId: this.fb.control<GameId>('minecraft', [Validators.required]),
      port: this.fb.control(MOCK_GAMES[0].defaultPort, [
        Validators.required,
        Validators.min(1024),
        Validators.max(65535)
      ]),
      settings: buildGameSettingsGroup(this.fb, 'minecraft')
    });
  }

  private listenToGameChanges(): void {
    this.serverForm.controls.gameId.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe((selectedGameId) => {
        this.serverForm.setControl('settings', buildGameSettingsGroup(this.fb, selectedGameId));

        const matchedGame = this.games.find((g) => g.id === selectedGameId);
        if(matchedGame) {
          this.serverForm.controls.port.setValue(matchedGame.defaultPort);
        }
      });
  }

  // getters for clean HTML template binding
  get selectedGameId(): GameId {
    return this.serverForm.controls.gameId.value;
  }

  get activeGame(): Game | undefined {
    return this.games.find((g) => g.id === this.selectedGameId);
  }

  get minecraftSettings(): MinecraftSettingsForm {
    return this.serverForm.controls.settings as MinecraftSettingsForm;
  }

  get rustSettings(): RustSettingsForm {
    return this.serverForm.controls.settings as RustSettingsForm;
  }

  get dayzSettings(): DayZSettingsForm {
    return this.serverForm.controls.settings as DayZSettingsForm;
  }

  addDayzMod(): void {
    if (this.selectedGameId === 'dayz') {
      this.dayzSettings.controls.mods.push(createModControl(this.fb));
    }
  }

  removeDayzMod(index: number): void {
    if (this.selectedGameId === 'dayz') {
      this.dayzSettings.controls.mods.removeAt(index);
    }
  }

  // custom validators
  private serverNameTakenValidator(): AsyncValidatorFn {
    return (control: AbstractControl): Observable<ValidationErrors | null> => {
      if (!control.value || control.value.trim().length < 3) {
        return of(null);
      }

      return timer(400).pipe(
        switchMap(() => this.mockCheckServerNameApi(control.value)),
        map((isTaken) => (isTaken ? { nameTaken: true } : null)),
        catchError(() => of(null))
      );
    };
  }

  private mockCheckServerNameApi(name: string): Observable<boolean> {
    const takenNames = ['survival-hub', 'rust-main', 'chernarus-pvp'];
    const isTaken = takenNames.includes(name.trim().toLowerCase());
    return timer(500).pipe(map(() => isTaken));
  }

  onSubmit(): void {
    if (this.serverForm.invalid || this.serverForm.pending) {
      this.serverForm.markAllAsTouched();
      return;
    }

    // Navigate to the games list after successful submission
    //this.router.navigate(['/games']);

    const payload = this.serverForm.getRawValue() as ServerConfig;

  }

  onCancel(): void {
    this.router.navigate(['/games']);
  }
}
