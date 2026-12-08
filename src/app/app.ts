import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterLink, RouterOutlet],
  selector: 'app-root',
  // styleUrl: './app.css',
  // templateUrl: './app.html',
  template: `
    <header class="site-header">
      <a class="logo" routerLink="/">Pantry &amp; Page</a>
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
export class App {
  // protected readonly title = signal('a5');
}
