import { Component, Input, inject } from '@angular/core';
import { Meal } from '../services/meal.service';
import { FavoritesService } from '../services/favorites.service';

@Component({
    selector: 'app-recipe-card',
    template: `
        <div class="card">
            <img [src]="meal.strMealThumb" alt="'Photo of ' + meal.strlMeal" />
            <h2>{{ meal.strMeal }}</h2>
            <button (click)="favorites.toggle(meal)" [attr.aria-pressed]="favorites.isSaved(meal.idMeal)">
                {{ favorites.isSaved(meal.idMeal) ? 'Saved' : 'Save' }}
            </button>
        </div>
    `
})
export class RecipeCard {
    @Input() meal!: Meal;
    favorites = inject(FavoritesService);
}