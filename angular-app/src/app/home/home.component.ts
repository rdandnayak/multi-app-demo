import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div>
      <h2>Welcome to the Angular Micro-Frontend</h2>

      <div class="info-box">
        <h3>About This App</h3>
        <p>
          This is an Angular 17 application using standalone components, demonstrating
          how to configure an Angular app to work as a micro-frontend with a specific base path.
        </p>
      </div>

      <div class="info-box">
        <h3>Key Configuration</h3>
        <p>The critical configuration for this Angular app includes:</p>
        <div class="code-block">// angular.json
{{ '{' }}
  "architect": {{ '{' }}
    "build": {{ '{' }}
      "options": {{ '{' }}
        "baseHref": "/angular/",
        "deployUrl": "/angular/"
      {{ '}' }}
    {{ '}' }}
  {{ '}' }}
{{ '}' }}</div>
        <div class="code-block">// app.config.ts
export const appConfig: ApplicationConfig = {{ '{' }}
  providers: [
    provideRouter(routes),
    {{ '{' }} provide: APP_BASE_HREF, useValue: '/angular/' {{ '}' }}
  ]
{{ '}' }};</div>
      </div>

      <div class="info-box">
        <h3>How It Works</h3>
        <ul>
          <li><strong>baseHref:</strong> Sets the base path for the application in index.html</li>
          <li><strong>deployUrl:</strong> Configures where assets (JS, CSS) are loaded from</li>
          <li><strong>APP_BASE_HREF:</strong> Tells Angular Router the base path for routing</li>
          <li><strong>Nginx proxy:</strong> Routes requests from <code>/angular/*</code> to this container</li>
          <li><strong>Client-side routing:</strong> Handles all routes within this app without page reloads</li>
        </ul>
      </div>

      <h3>Navigation</h3>
      <p>Try navigating to:</p>
      <ul>
        <li>Home (current page)</li>
        <li>About - Learn about Angular architecture</li>
        <li>Contact - See deployment information</li>
      </ul>

      <a href="/" class="back-link">← Back to Gateway Home</a>
    </div>
  `
})
export class HomeComponent {}
