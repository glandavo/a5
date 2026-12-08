import { Component, inject } from '@angular/core';
import { RecipeCard } from '../components/recipe-card.component';
import { FavoritesService } from '../services/favorites.service';

@Component({
    selector: 'app-favorites-page',
    imports: [RecipeCard],
    template: `
        <h1>My Favorite Recipes</h1>

        @if (favorites.favorites().length === 0) {
            <p>You haven't saved any recipes yet.</p>
        }

        <div class="grid">
            @for (meal of favorites.favorites(); track meal.idMeal) {
                <app-recipe-card [meal]="meal" />
            }
        </div>
    `,
})
export class FavoritesPage {
    favorites = inject(FavoritesService);
}