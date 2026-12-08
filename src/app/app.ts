import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterLink, RouterOutlet],
  selector: 'app-root',
  template: `
    <header class="site-header">
      <a class="logo" routerLink="/">Pantry</a>
      <nav>
        <a routerLink="/">Search</a>
        <a routerLink="/favorites">Favorites</a>
      </nav>
    </header>
    <main>
      <router-outlet />
    </main>
    <footer>Recipes from TheMealDB</footer>
  `,
})
export class App { }
