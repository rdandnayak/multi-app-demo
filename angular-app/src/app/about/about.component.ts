import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div>
      <h2>About the Angular Micro-Frontend</h2>

      <div class="info-box">
        <h3>Technology Stack</h3>
        <ul>
          <li><strong>Angular 17</strong> - Latest version with standalone components</li>
          <li><strong>TypeScript</strong> - Strongly-typed JavaScript for better tooling</li>
          <li><strong>Angular Router</strong> - Built-in routing with lazy loading support</li>
          <li><strong>Angular CLI</strong> - Powerful command-line interface for builds</li>
          <li><strong>Docker</strong> - Multi-stage build for optimized production images</li>
        </ul>
      </div>

      <div class="info-box">
        <h3>Standalone Components</h3>
        <p>This app uses Angular 17's standalone components architecture:</p>
        <div class="code-block">&#64;Component({{ '{' }}
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: \`...\`
{{ '}' }})
export class HomeComponent {{ '{' }}{{ '}' }}</div>
        <p>Benefits: No NgModules required, simpler structure, better tree-shaking</p>
      </div>

      <div class="info-box">
        <h3>Build Process</h3>
        <p>This app uses a multi-stage Docker build:</p>
        <div class="code-block"># Stage 1: Build
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Serve with nginx
FROM nginx:alpine
COPY --from=builder /app/dist/angular-mfe /usr/share/nginx/html
EXPOSE 80</div>
        <p>The Angular CLI automatically optimizes the build with ahead-of-time compilation, tree-shaking, and minification.</p>
      </div>

      <div class="info-box">
        <h3>Angular Advantages</h3>
        <ul>
          <li><strong>Complete framework:</strong> Router, forms, HTTP client all included</li>
          <li><strong>TypeScript-first:</strong> Strong typing catches errors at compile time</li>
          <li><strong>Dependency injection:</strong> Built-in DI system for better testability</li>
          <li><strong>RxJS integration:</strong> Reactive programming for complex async operations</li>
          <li><strong>Enterprise-ready:</strong> Opinionated structure scales well for large teams</li>
        </ul>
      </div>

      <div class="info-box">
        <h3>Comparison with Other Micro-Frontends</h3>
        <ul>
          <li><strong>React App:</strong> Library-based, more flexibility in architecture</li>
          <li><strong>Angular App (current):</strong> Full framework, opinionated structure</li>
          <li><strong>Static App:</strong> Zero framework, pure HTML/CSS/JS</li>
        </ul>
        <p>Each approach has its place - the reverse proxy pattern supports them all!</p>
      </div>

      <h3>Development Workflow</h3>
      <ol>
        <li>Make changes to Angular components</li>
        <li>Angular CLI provides hot module replacement</li>
        <li>Build Docker image when ready</li>
        <li>Deploy independently - no coordination needed</li>
      </ol>

      <a href="/" class="back-link">← Back to Gateway Home</a>
    </div>
  `
})
export class AboutComponent {}
