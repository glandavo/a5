import { Component, inject, signal } from '@angular/core';
import { Meal, MealService } from '../services/meal.service';
import { RecipeCard } from '../components/recipe-card.component';

@Component({
    selector: 'app-search-page',
    imports: [RecipeCard],
    template: `
    <h1>Find a recipe</h1>

    <div class="search-bar">
      <input
        #box
        type="search"
        placeholder="Try chicken, pasta, cake..."
        aria-label="Search recipes"
        (keyup.enter)="search(box.value)"
      />
      <button (click)="search(box.value)">Search</button>

      <select #cat aria-label="Filter by category" (change)="filter(cat.value)">
        <option value="">All categories</option>
        @for (c of categories(); track c) {
          <option [value]="c">{{ c }}</option>
        }
      </select>
    </div>

    <p aria-live="polite">{{ message() }}</p>

    <div class="grid">
      @for (meal of meals(); track meal.idMeal) {
        <app-recipe-card [meal]="meal" />
      }
    </div>
  `,
})
export class SearchPage {
    private mealService = inject(MealService);

    meals = signal<Meal[]>([]);
    categories = signal<string[]>([]);
    message = signal('');

    constructor() {
        this.mealService.categories().subscribe((list) => this.categories.set(list));
        this.search('chicken');
    }

    search(text: string) {
        this.mealService.search(text).subscribe({
            next: (list) => this.show(list),
            error: () => this.message.set('Could not load recipes. Please try again.')
        });
    }

    filter(category: string) {
        if (!category) {
            this.search('chicken');
            return;
        }
        this.mealService.byCategory(category).subscribe({
            next: (list) => this.show(list),
            error: () => this.message.set('Could not load recipes. Please try again'),
        });
    }

    private show(list: Meal[]) {
        this.meals.set(list);
        this.message.set(list.length ? `${list.length} recipe found` : 'No recipes found');
    }
}
