import { Injectable, signal } from '@angular/core';
import { Meal } from './meal.service';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
    favorites = signal<Meal[]>([]);

    constructor() {
        const saved = localStorage.getItem('favorites');
        if (saved) {
            this.favorites.set(JSON.parse(saved));
        }
    }

    isSaved(id: string) {
        return this.favorites().some((m) => m.idMeal === id);
    }

    toggle(meal: Meal) {
        if (this.isSaved(meal.idMeal)) {
            this.favorites.set(this.favorites().filter((m) => m.idMeal !== meal.idMeal));
        } else {
            this.favorites.set([...this.favorites(), meal]);
        }
        localStorage.setItem('favorites', JSON.stringify(this.favorites()));
    }
}