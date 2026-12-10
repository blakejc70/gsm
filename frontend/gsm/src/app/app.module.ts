import { NgModule, provideZoneChangeDetection } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { routes } from './app.routes';
import { App } from './app';
import { GameList } from './components/game-list/game-list';
import { GameCard } from './components/game-card/game-card';

@NgModule({
  declarations: [App, GameList, GameCard],
  imports: [BrowserModule, RouterModule.forRoot(routes)],
  providers: [provideZoneChangeDetection({ eventCoalescing: true })],
  bootstrap: [App],
})
export class AppModule {}
