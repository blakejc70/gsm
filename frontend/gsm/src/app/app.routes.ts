import { RouterModule, Routes } from '@angular/router';
import { GameList } from './components/game-list/game-list';
import { CreateServer } from './components/create-server/create-server';
import { NgModule } from '@angular/core';

export const routes: Routes = [
    { path: 'games', component: GameList },
    { path: 'games/create', component: CreateServer },
    { path: '', redirectTo: '/games', pathMatch: 'full' }
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule {}