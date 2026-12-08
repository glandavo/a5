import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';

export interface Meal {
    idMeal: string;
    strMeal: string;
    strMealThumb: string;
}

@Injectable({ providedIn: 'root' })
export class MealService {
    private http = inject(HttpClient);
    private base = 'https://www.themealdb.com/api/json/v1/1';

    search(text: string) {
        return this.http
            .get<{ meals: Meal[] | null }>(`${this.base}/search.php?s=${encodeURIComponent(text)}`)
            .pipe(map((r) => r.meals ?? []));
    }

    categories() {
        return this.http
            .get<{ meals: { strCategory: string }[] }>(`${this.base}/list.php?c=list`)
            .pipe(map((r) => r.meals.map((m) => m.strCategory)));
    }

    byCategory(category: string) {
        return this.http
            .get<{ meals: Meal[] | null }>(`${this.base}/filter.php?c=${encodeURIComponent(category)}`)
            .pipe(map((r) => r.meals ?? []));
    }
}