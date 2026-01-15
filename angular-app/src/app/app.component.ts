import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="container">
      <header class="header">
        <h1>
          Angular Micro-Frontend
          <span class="badge">Angular 17</span>
        </h1>
        <p>Demonstrating base path: <code>/angular/</code></p>
      </header>

      <nav class="nav">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Home</a>
        <a routerLink="/about" routerLinkActive="active">About</a>
        <a routerLink="/contact" routerLinkActive="active">Contact</a>
      </nav>

      <main class="main">
        <router-outlet></router-outlet>
      </main>

      <footer class="footer">
        <p>Angular Micro-Frontend | Standalone Components | Independently deployable</p>
      </footer>
    </div>
  `
})
export class AppComponent {
  title = 'angular-mfe';
}
