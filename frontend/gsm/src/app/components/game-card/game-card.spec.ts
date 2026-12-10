import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppModule } from '../../app.module';
import { GameCard } from './game-card';
import { Game } from '../../models/game';

describe('GameCard', () => {
  let component: GameCard;
  let fixture: ComponentFixture<GameCard>;

  const testGame: Game = {
    id: 'minecraft',
    name: 'Minecraft',
    description: 'Test description',
    defaultPort: 25565,
    accent: '#4caf50'
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule],
    }).compileComponents();

    fixture = TestBed.createComponent(GameCard);
    component = fixture.componentInstance;
    component.game = testGame;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the game name and port', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h2')?.textContent).toContain('Minecraft');
    expect(el.querySelector('small')?.textContent).toContain('25565');
  });
});
