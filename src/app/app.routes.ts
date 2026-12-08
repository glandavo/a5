import { Routes } from '@angular/router';
import { SearchPage } from './pages/search.page';
import { FavoritesPage } from './pages/favorites.page';

export const routes: Routes = [
    { path: '', component: SearchPage, title: 'Search recipes' },
    { path: 'favorites', component: FavoritesPage, title: 'My Favorite Recipes' },
    { path: '**', redirectTo: '' },
];
