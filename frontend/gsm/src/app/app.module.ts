import { NgModule, provideZoneChangeDetection } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { routes } from './app.routes';
import { App } from './app';
import { GameList } from './components/game-list/game-list';
import { GameCard } from './components/game-card/game-card';
import { SearchBox } from './components/search-box/search-box';
import { CreateServer } from './components/create-server/create-server';
import { ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [App, GameList, GameCard, SearchBox, CreateServer],
  imports: [BrowserModule, RouterModule.forRoot(routes), ReactiveFormsModule],
  providers: [provideZoneChangeDetection({ eventCoalescing: true })],
  bootstrap: [App],
})
export class AppModule {}
