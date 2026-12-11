import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppModule } from '../../app.module';
import { CreateServer } from './create-server';

describe('CreateServer', () => {
  let component: CreateServer;
  let fixture: ComponentFixture<CreateServer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule],
    }).compileComponents();

    fixture = TestBed.createComponent(CreateServer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('updates the server name control when the user types', () => {
    const input: HTMLInputElement = fixture.nativeElement.querySelector('#serverName');

    input.value = 'TestServer';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(component.serverForm.controls.serverName.value).toBe('TestServer');
    expect(component.serverForm.controls.serverName.hasError('required')).toBe(false);
  });
});
