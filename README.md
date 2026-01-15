# Micro-Frontend Demo - Reverse Proxy Pattern

A complete working demonstration of the **reverse proxy micro-frontend architecture** with three independent applications (React, Angular, and Static HTML/JS) served through a single Nginx gateway.

## Architecture Overview

```
                    ┌─────────────────┐
                    │   Gateway       │
                    │   (Nginx:80)    │
                    └────────┬─────────┘
                             │
         ┌───────────────────┼───────────────────┐
         │                   │                   │
    /react/*              /angular/*          /static/*
         │                   │                   │
    ┌────▼────┐         ┌────▼────┐        ┌────▼────┐
    │ React   │         │ Angular │        │ Static  │
    │ (Vite)  │         │ (CLI)   │        │ HTML/JS │
    │ Port 80 │         │ Port 80 │        │ Port 80 │
    └─────────┘         └─────────┘        └─────────┘
```

## Key Features

- **Framework Agnostic**: React, Angular, and vanilla JS apps coexist
- **Independent Deployment**: Each app can be deployed separately
- **Path-Based Routing**: `/react/`, `/angular/`, `/static/`
- **Complete Isolation**: Apps don't share code or dependencies
- **Docker-Based**: Each app runs in its own container
- **Production Ready**: Deployable to Railway.app or any container platform

> **📚 Want to learn about other micro-frontend patterns?** See [ARCHITECTURE_PATTERNS.md](./ARCHITECTURE_PATTERNS.md) for a comprehensive comparison of Reverse Proxy, Application Shell, Module Federation, and Iframe-based patterns with decision frameworks.

## Quick Start

### Prerequisites

- Docker and Docker Compose installed
- Node.js 18+ (for local development without Docker)

### Run Locally with Docker Compose

```bash
# Clone the repository
git clone <your-repo-url>
cd micro-front-demo

# Build and start all services
docker-compose up --build

# Access the applications
# Gateway:       http://localhost:8080/
# React App:     http://localhost:8080/react/
# Angular App:   http://localhost:8080/angular/
# Static App:    http://localhost:8080/static/
```

To stop:
```bash
docker-compose down
```

## Project Structure

```
micro-front-demo/
├── gateway/                    # Nginx reverse proxy
│   ├── Dockerfile
│   └── nginx.conf             # Routing configuration
├── react-app/                 # React micro-frontend
│   ├── Dockerfile
│   ├── package.json
│   ├── vite.config.js         # base: '/react/'
│   └── src/
│       ├── main.jsx
│       ├── App.jsx            # basename="/react"
│       └── pages/
├── angular-app/               # Angular micro-frontend
│   ├── Dockerfile
│   ├── package.json
│   ├── angular.json           # baseHref: "/angular/"
│   └── src/
│       └── app/
│           ├── app.config.ts  # APP_BASE_HREF provider
│           └── app.routes.ts
├── static-app/                # Static HTML/JS micro-frontend
│   ├── Dockerfile
│   ├── index.html             # <base href="/static/">
│   ├── about.html
│   ├── contact.html
│   └── css/
├── docker-compose.yml         # Local development orchestration
└── README.md                  # This file
```

## Application Details

### React App (`/react/`)

- **Framework**: React 18
- **Build Tool**: Vite 5
- **Router**: React Router v6
- **Features**:
  - Fast HMR with Vite
  - Modern React hooks
  - Client-side routing

**Key Configuration**:
```javascript
// vite.config.js
export default defineConfig({
  plugins: [react()],
  base: '/react/',  // Critical for base path
})

// App.jsx
<BrowserRouter basename="/react">
  <Routes>...</Routes>
</BrowserRouter>
```

### Angular App (`/angular/`)

- **Framework**: Angular 17
- **Architecture**: Standalone Components
- **Language**: TypeScript 5.2
- **Features**:
  - Modern standalone components
  - Built-in routing
  - AOT compilation

**Key Configuration**:
```json
// angular.json
{
  "build": {
    "options": {
      "baseHref": "/angular/",
      "deployUrl": "/angular/"
    }
  }
}
```

```typescript
// app.config.ts
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    { provide: APP_BASE_HREF, useValue: '/angular/' }
  ]
};
```

### Static App (`/static/`)

- **Technology**: Pure HTML, CSS, JavaScript
- **Features**:
  - Zero build step
  - Minimal footprint
  - Simple navigation

**Key Configuration**:
```html
<!-- All HTML pages -->
<head>
  <base href="/static/">
  <link rel="stylesheet" href="css/style.css">
</head>
```

## How It Works

### 1. Request Flow

1. User navigates to `example.com/react/about`
2. Nginx gateway receives request
3. Gateway matches `/react/*` path
4. Proxies request to React app container
5. React app handles client-side routing
6. Returns HTML/JS/CSS assets

### 2. Base Path Configuration

Each app **must** be configured to work with its base path:

| App | Base Path | Configuration Method |
|-----|-----------|---------------------|
| React | `/react/` | Vite config + Router basename |
| Angular | `/angular/` | angular.json + APP_BASE_HREF |
| Static | `/static/` | HTML `<base>` tag |

### 3. Gateway Routing

```nginx
# Nginx configuration
location /react/ {
    proxy_pass http://react-app:80/;
    proxy_set_header Host $host;
}

location /angular/ {
    proxy_pass http://angular-app:80/;
    proxy_set_header Host $host;
}

location /static/ {
    proxy_pass http://static-app:80/;
    proxy_set_header Host $host;
}
```

## Development

### Working on Individual Apps

Each app can be developed independently:

**React App**:
```bash
cd react-app
npm install
npm run dev
# Runs on http://localhost:3001
```

**Angular App**:
```bash
cd angular-app
npm install
npm start
# Runs on http://localhost:4200
```

**Static App**:
```bash
cd static-app
# Open index.html in browser or use simple server
python3 -m http.server 8000
```

### Building Individual Containers

```bash
# Build React app container
docker build -t react-mfe ./react-app

# Build Angular app container
docker build -t angular-mfe ./angular-app

# Build Static app container
docker build -t static-mfe ./static-app

# Build Gateway
docker build -t mfe-gateway ./gateway
```

## Deployment to Railway.app

Railway.app offers free tier hosting perfect for this demo.

### Step 1: Push to GitHub

```bash
git add .
git commit -m "Initial commit: Micro-frontend demo"
git remote add origin <your-github-repo>
git push -u origin main
```

### Step 2: Create Railway Project

1. Go to [Railway.app](https://railway.app)
2. Sign up with GitHub
3. Create new project
4. Connect to your GitHub repository

### Step 3: Create Services

Create **4 separate services** from the same repository:

#### Service 1: Gateway (Public)
- **Name**: `mfe-gateway`
- **Root Directory**: `gateway`
- **Build**: Docker
- **Public Domain**: Enable
- **Port**: 80

#### Service 2: React App (Internal)
- **Name**: `mfe-react`
- **Root Directory**: `react-app`
- **Build**: Docker
- **Public Domain**: Disabled (internal only)
- **Port**: 80

#### Service 3: Angular App (Internal)
- **Name**: `mfe-angular`
- **Root Directory**: `angular-app`
- **Build**: Docker
- **Public Domain**: Disabled (internal only)
- **Port**: 80

#### Service 4: Static App (Internal)
- **Name**: `mfe-static`
- **Root Directory**: `static-app`
- **Build**: Docker
- **Public Domain**: Disabled (internal only)
- **Port**: 80

### Step 4: Configure Gateway for Railway

Update `gateway/nginx.conf` to use Railway's internal networking:

```nginx
upstream react_app {
    server mfe-react.railway.internal:80;
}

upstream angular_app {
    server mfe-angular.railway.internal:80;
}

upstream static_app {
    server mfe-static.railway.internal:80;
}
```

### Step 5: Deploy

Railway auto-deploys on git push:

```bash
git push origin main
```

Your app will be available at: `https://mfe-gateway.railway.app/`

## Testing

### Local Testing Checklist

- [ ] All containers build successfully
- [ ] Gateway landing page loads at http://localhost:8080/
- [ ] React app loads at http://localhost:8080/react/
- [ ] React routing works (/, /about, /contact)
- [ ] Angular app loads at http://localhost:8080/angular/
- [ ] Angular routing works (/, /about, /contact)
- [ ] Static app loads at http://localhost:8080/static/
- [ ] Static navigation works (index, about, contact)
- [ ] Links between apps work (causes full page reload)

### Testing Individual Apps

```bash
# Test React app build
cd react-app
npm install
npm run build
# Check dist/ folder

# Test Angular app build
cd angular-app
npm install
npm run build
# Check dist/angular-mfe/ folder

# Test Static app
cd static-app
# Just verify files are present
```

## Architecture Benefits

### ✅ What This Pattern Gives You

1. **Technology Independence**: Each app uses different framework/version
2. **Team Autonomy**: Teams work independently without coordination
3. **Independent Deployment**: Deploy one app without touching others
4. **Failure Isolation**: Bug in one app doesn't break others
5. **Easy Scaling**: Scale individual apps based on load
6. **Simple Onboarding**: New apps just need base path config
7. **Framework Agnostic**: Works with ANY web technology

### ⚠️ Trade-offs

1. **Full Page Reloads**: Navigating between apps reloads the page
2. **No Shared State**: Apps can't share React context or Angular services
3. **Duplicate Dependencies**: Each app bundles its own React/Angular
4. **No Unified Routing**: Can't have single router across all apps

### When to Use This Pattern

✅ **Good fit when**:
- Multiple teams working on different parts
- Apps have different tech stacks
- Independent deployment is priority
- Apps are functionally separate

❌ **Not ideal when**:
- Need seamless SPA navigation between sections
- Apps need to share complex state
- Bundle size is critical concern
- Single team maintaining everything

## Troubleshooting

### Issue: React app shows 404 on refresh

**Solution**: Nginx needs to redirect all routes to index.html
```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

### Issue: Assets loading from wrong path

**Solution**: Check base path configuration
- React: `base: '/react/'` in vite.config.js
- Angular: `baseHref: "/angular/"` in angular.json
- Static: `<base href="/static/">` in HTML

### Issue: Gateway can't connect to app containers

**Solution**: Ensure all services are on same Docker network
```yaml
networks:
  - mfe-network
```

### Issue: Railway deployment fails

**Solution**:
1. Check Dockerfile paths are correct
2. Verify root directory is set per service
3. Check build logs for errors

## Further Reading

### Internal Documentation
- **[ARCHITECTURE_PATTERNS.md](./ARCHITECTURE_PATTERNS.md)** - Comprehensive comparison of all micro-frontend patterns (Reverse Proxy, Application Shell, Module Federation, Iframes) with decision frameworks

### External Resources
- [Micro-frontends.org](https://micro-frontends.org/)
- [Martin Fowler on Micro-frontends](https://martinfowler.com/articles/micro-frontends.html)
- [Nginx Reverse Proxy](https://docs.nginx.com/nginx/admin-guide/web-server/reverse-proxy/)
- [Railway Documentation](https://docs.railway.app/)

## License

MIT License - feel free to use for learning or production projects.

## Contributing

This is a demo project, but improvements welcome! Areas for enhancement:

- Add shared authentication example
- Demonstrate inter-app communication via events
- Add monitoring/logging setup
- Include CI/CD pipeline examples
- Add Kubernetes deployment manifests

---

**Built to demonstrate the reverse proxy micro-frontend pattern** | Each app is independently deployable | Framework agnostic | Production ready
