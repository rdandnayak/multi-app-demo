# Micro-Frontend Architecture Patterns - Complete Guide

This document provides a comprehensive comparison of different micro-frontend architectural patterns, helping you choose the right approach for your specific requirements.

## Table of Contents

1. [Introduction](#introduction)
2. [Pattern Comparison Matrix](#pattern-comparison-matrix)
3. [Pattern 1: Reverse Proxy / Gateway Pattern](#pattern-1-reverse-proxy--gateway-pattern) ⭐ IMPLEMENTED
4. [Pattern 2: Application Shell / Container Pattern](#pattern-2-application-shell--container-pattern)
5. [Pattern 3: Module Federation (Webpack 5)](#pattern-3-module-federation-webpack-5)
6. [Pattern 4: Iframe-Based Isolation](#pattern-4-iframe-based-isolation)
7. [Decision Framework](#decision-framework)
8. [Hybrid Approaches](#hybrid-approaches)
9. [Real-World Examples](#real-world-examples)

---

## Introduction

Micro-frontends extend the microservices concept to frontend development, allowing multiple teams to work on different parts of a web application independently. Choosing the right architecture pattern is critical for long-term success.

### Core Requirements Addressed

This guide evaluates patterns against these requirements:
- ✅ Support integrating ANY web app in the future
- ✅ Apps may be built using Angular, React, or any framework
- ✅ No control over how apps are built internally
- ✅ Apps may be delivered as Docker containers
- ✅ All apps under single domain (example.com/app1, example.com/app2)
- ✅ Apps remain independently deployable
- ✅ Minimal or no code changes to existing apps

---

## Pattern Comparison Matrix

| Criteria | Reverse Proxy | App Shell | Module Federation | Iframe |
|----------|---------------|-----------|-------------------|--------|
| **Code Changes Required** | Minimal (base path only) | Major (expose entry points) | Major (federated modules) | Minimal |
| **Framework Independence** | ✅ Complete | ⚠️ Partial | ❌ Requires matching versions | ✅ Complete |
| **Build Tool Independence** | ✅ Any | ⚠️ Compatible builds | ❌ Requires Webpack 5+ | ✅ Any |
| **Navigation Speed** | ⚠️ Full page reload | ✅ SPA-like | ✅ SPA-like | ⚠️ Full page reload |
| **State Sharing** | ❌ None | ✅ Via shell | ✅ Via shared modules | ⚠️ Complex (postMessage) |
| **Deployment Independence** | ✅ Complete | ⚠️ Shell coordination | ⚠️ Version coordination | ✅ Complete |
| **Bundle Size** | ⚠️ Duplicated deps | ⚠️ Duplicated deps | ✅ Shared deps | ⚠️ Duplicated deps |
| **Failure Isolation** | ✅ Complete | ⚠️ Shell can fail | ⚠️ Runtime deps can fail | ✅ Complete |
| **Docker Native** | ✅ Yes | ⚠️ Complex | ⚠️ Complex | ⚠️ Complex |
| **Works with ANY App** | ✅ Yes | ❌ No | ❌ No | ✅ Yes |
| **Complexity** | 🟢 Low | 🟡 Medium | 🔴 High | 🟢 Low |
| **Production Ready** | ✅ Battle-tested | ⚠️ Needs careful design | ⚠️ Still evolving | ⚠️ Poor UX |

**Legend**: ✅ Excellent | ⚠️ Acceptable with caveats | ❌ Not supported | 🟢 Easy | 🟡 Moderate | 🔴 Difficult

---

## Pattern 1: Reverse Proxy / Gateway Pattern

⭐ **This is the pattern implemented in this demo.**

### Architecture Diagram

```
                    ┌─────────────────┐
                    │   Nginx/Traefik │
                    │   Gateway       │
                    └────────┬─────────┘
                             │
         ┌───────────────────┼───────────────────┐
         │                   │                   │
    /app1/*              /app2/*            /app3/*
         │                   │                   │
    ┌────▼────┐         ┌────▼────┐        ┌────▼────┐
    │ React   │         │ Angular │        │ Vue     │
    │ App     │         │ App     │        │ App     │
    │(Docker) │         │(Docker) │        │(Docker) │
    └─────────┘         └─────────┘        └─────────┘
```

### How It Works

1. **Gateway** (Nginx/Traefik/Kong) receives all requests
2. Routes based on URL path prefix to appropriate container
3. Each app runs independently, handles its own routing
4. Apps are unaware of each other's existence
5. Full page reload when navigating between apps

### Implementation Details

**Gateway Configuration (Nginx)**:
```nginx
http {
    upstream app1 { server app1:80; }
    upstream app2 { server app2:80; }

    server {
        listen 80;

        location /app1/ {
            proxy_pass http://app1/;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
        }

        location /app2/ {
            proxy_pass http://app2/;
            proxy_set_header Host $host;
        }
    }
}
```

**App Configuration Requirements**:
- React: `<BrowserRouter basename="/app1">`
- Angular: `angular.json` → `baseHref: "/app1/"`
- Static: `<base href="/app1/">`

### Pros

✅ **Zero code changes** - Only base path configuration needed
✅ **True framework independence** - Any tech stack works
✅ **Build tool agnostic** - Vite, Webpack, Rollup, or none
✅ **Complete isolation** - Apps never interfere with each other
✅ **Independent deployments** - No coordination required
✅ **Docker-native** - Each app = one container
✅ **Simple to understand** - Standard reverse proxy pattern
✅ **Battle-tested** - Used by Spotify, Amazon, Zalando
✅ **Failure isolation** - One app crash doesn't affect others
✅ **Easy debugging** - Each app can be debugged independently
✅ **Team autonomy** - Teams work completely independently

### Cons

❌ **Full page reload** between apps - Slower navigation
❌ **No shared state** - Can't share React context or services
❌ **Duplicate dependencies** - Each app bundles its own React/Angular
❌ **Larger total payload** - Multiple framework instances loaded
❌ **No unified navigation** - Each app manages its own nav

### Trade-offs

**You gain**: Independence, simplicity, resilience
**You lose**: Performance optimization, seamless UX across apps

### When to Use

✅ **Perfect when**:
- You need to integrate ANY web app (constraint #1)
- Apps use different frameworks or versions
- Multiple teams working independently
- Docker/Kubernetes deployment
- Apps are functionally distinct (e.g., dashboard, admin, docs)
- Independent deployment is highest priority
- You don't control how apps are built

❌ **Avoid when**:
- All apps built by same team with same tech
- Seamless SPA navigation is critical
- Bundle size is primary concern
- Apps need to share complex state

### Cost & Complexity

- **Implementation**: 🟢 Simple (1-2 days)
- **Maintenance**: 🟢 Low
- **Learning Curve**: 🟢 Minimal
- **Infrastructure**: Standard reverse proxy + containers

---

## Pattern 2: Application Shell / Container Pattern

### Architecture Diagram

```
┌──────────────────────────────────────────┐
│         Application Shell (Host)          │
│  ┌────────────────────────────────────┐  │
│  │  Shared Navigation / Auth / Layout │  │
│  └────────────────────────────────────┘  │
│  ┌────────────────────────────────────┐  │
│  │                                    │  │
│  │  ┌──────────┐  ┌──────────┐      │  │
│  │  │ Child    │  │ Child    │      │  │
│  │  │ App 1    │  │ App 2    │      │  │
│  │  │ (React)  │  │ (Angular)│      │  │
│  │  └──────────┘  └──────────┘      │  │
│  │                                    │  │
│  └────────────────────────────────────┘  │
└──────────────────────────────────────────┘
```

### How It Works

1. **Host shell** app loads first (usually React or Angular)
2. Shell provides navigation, authentication, layout
3. Child apps are loaded dynamically into shell container
4. Apps communicate through shell's event bus or state management
5. Single-page app experience across all child apps

### Implementation Details

**Host Shell**:
```javascript
// Shell app (React)
import { lazy, Suspense } from 'react';

const App1 = lazy(() => import('app1/App'));
const App2 = lazy(() => import('app2/App'));

function Shell() {
  return (
    <Layout>
      <Router>
        <Route path="/app1/*" element={
          <Suspense fallback={<Loading />}>
            <App1 />
          </Suspense>
        } />
        <Route path="/app2/*" element={
          <Suspense fallback={<Loading />}>
            <App2 />
          </Suspense>
        } />
      </Router>
    </Layout>
  );
}
```

**Child App Requirements**:
```javascript
// Each child app must expose mount/unmount
export function mount(container, props) {
  const root = ReactDOM.createRoot(container);
  root.render(<App {...props} />);
  return () => root.unmount();
}
```

### Pros

✅ **SPA experience** - No page reloads between apps
✅ **Shared layout** - Common navigation, header, footer
✅ **State sharing** - Apps can share auth, user data
✅ **Unified navigation** - Single source of truth for routing
✅ **Shared services** - API clients, auth can be centralized
✅ **Better UX** - Smooth transitions between apps
✅ **Shared UI components** - Design system in shell

### Cons

❌ **REQUIRES code changes** - All apps need mount/unmount lifecycle
❌ **Framework version conflicts** - React 17 vs 18, Angular 14 vs 17
❌ **Tight coupling** - Shell update can break child apps
❌ **Complex coordination** - Teams must align on contracts
❌ **Shared dependency hell** - Managing versions across apps
❌ **Breaking changes cascade** - Shell bug affects all apps
❌ **NOT framework agnostic** - Mixing React + Angular is hard
❌ **Build complexity** - Need compatible build configurations
❌ **Testing complexity** - Must test app in isolation + with shell

### Trade-offs

**You gain**: Better UX, shared code, unified experience
**You lose**: Independence, flexibility, isolation

### When to Use

✅ **Good when**:
- All apps built by same organization
- Willing to coordinate on framework versions
- Shared authentication/navigation is critical
- Apps are closely related functionally
- SPA experience is highest priority
- You control all app builds

❌ **Avoid when**:
- Need to integrate ANY web app (your constraint #1)
- Apps use different frameworks or versions
- Complete independence is required
- Legacy apps can't be modified
- Multiple external teams involved

### Cost & Complexity

- **Implementation**: 🟡 Medium (2-4 weeks)
- **Maintenance**: 🔴 High (ongoing coordination)
- **Learning Curve**: 🟡 Moderate
- **Infrastructure**: Standard hosting + careful versioning

---

## Pattern 3: Module Federation (Webpack 5)

### Architecture Diagram

```
┌─────────────────────────────────────────┐
│          Webpack Module Federation       │
│                                          │
│  ┌────────────┐      ┌────────────┐    │
│  │   Host     │◄────►│  Remote 1  │    │
│  │   App      │      │  (React)   │    │
│  │            │      └────────────┘    │
│  │            │                         │
│  │            │      ┌────────────┐    │
│  │            │◄────►│  Remote 2  │    │
│  │            │      │  (Angular) │    │
│  └────────────┘      └────────────┘    │
│                                          │
│  Shared: react@18.2.0, lodash@4.17.21  │
└─────────────────────────────────────────┘
```

### How It Works

1. **Module Federation** allows Webpack apps to dynamically load code from other Webpack apps
2. Host app defines which remote apps to load
3. Remotes expose specific modules (components, services)
4. Shared dependencies loaded once at runtime
5. SPA experience with code splitting across apps

### Implementation Details

**Host App Configuration**:
```javascript
// webpack.config.js (Host)
module.exports = {
  plugins: [
    new ModuleFederationPlugin({
      name: 'host',
      remotes: {
        app1: 'app1@http://localhost:3001/remoteEntry.js',
        app2: 'app2@http://localhost:3002/remoteEntry.js',
      },
      shared: {
        react: { singleton: true, requiredVersion: '^18.2.0' },
        'react-dom': { singleton: true },
      },
    }),
  ],
};
```

**Remote App Configuration**:
```javascript
// webpack.config.js (Remote)
module.exports = {
  plugins: [
    new ModuleFederationPlugin({
      name: 'app1',
      filename: 'remoteEntry.js',
      exposes: {
        './App': './src/App',
        './Button': './src/components/Button',
      },
      shared: {
        react: { singleton: true, requiredVersion: '^18.2.0' },
      },
    }),
  ],
};
```

**Consuming Remote**:
```javascript
// Host app
const App1 = lazy(() => import('app1/App'));

function Host() {
  return (
    <Suspense fallback={<Loading />}>
      <App1 />
    </Suspense>
  );
}
```

### Pros

✅ **Shared dependencies** - Single React instance across apps
✅ **Dynamic loading** - Load apps on demand
✅ **SPA experience** - No page reloads
✅ **Code splitting** - Optimized bundle sizes
✅ **Runtime integration** - No build-time coupling
✅ **Bi-directional** - Host/remotes can consume each other
✅ **Version negotiation** - Webpack resolves compatible versions

### Cons

❌ **REQUIRES Webpack 5+** - Can't use Vite, Rollup, esbuild, Parcel
❌ **REQUIRES code changes** - Must configure federation in all apps
❌ **Exact version matching** - React 18.2.0 !== 18.2.1 can break
❌ **Framework lock-in** - Angular + React federation is experimental
❌ **Complex debugging** - Runtime module resolution issues
❌ **Version hell** - Managing shared dependencies across teams
❌ **Breaking changes** - Shared lib upgrade breaks all apps
❌ **NOT build tool agnostic** - Your constraint #3 violated
❌ **Fragile** - Runtime dependency resolution can fail mysteriously
❌ **Testing challenges** - Hard to test in isolation

### Trade-offs

**You gain**: Optimal bundle size, shared code, flexibility
**You lose**: Build tool freedom, simplicity, stability

### When to Use

✅ **Good when**:
- All apps use Webpack 5+
- Same framework across all apps
- Willing to coordinate dependency versions
- Performance optimization is critical
- Teams can coordinate on breaking changes
- You control all builds

❌ **Avoid when**:
- Need to integrate ANY web app (your constraint #1)
- Apps use different build tools (Vite, esbuild, etc.)
- Can't control app builds (constraint #2)
- Legacy apps using old Webpack
- Need rock-solid stability
- Multiple external teams with no coordination

### Cost & Complexity

- **Implementation**: 🔴 High (4-6 weeks)
- **Maintenance**: 🔴 High (ongoing version management)
- **Learning Curve**: 🔴 Steep
- **Infrastructure**: Complex build pipeline

---

## Pattern 4: Iframe-Based Isolation

### Architecture Diagram

```
┌────────────────────────────────────────┐
│         Parent Window (Shell)          │
│  ┌──────────────────────────────────┐  │
│  │  Navigation / Layout             │  │
│  └──────────────────────────────────┘  │
│                                        │
│  ┌──────────────────────────────────┐  │
│  │ <iframe src="/app1">             │  │
│  │   ┌─────────────────────────┐    │  │
│  │   │  App 1 (React)          │    │  │
│  │   │  Isolated environment   │    │  │
│  │   └─────────────────────────┘    │  │
│  └──────────────────────────────────┘  │
│                                        │
│  ┌──────────────────────────────────┐  │
│  │ <iframe src="/app2">             │  │
│  │   ┌─────────────────────────┐    │  │
│  │   │  App 2 (Angular)        │    │  │
│  │   │  Isolated environment   │    │  │
│  │   └─────────────────────────┘    │  │
│  └──────────────────────────────────┘  │
└────────────────────────────────────────┘
```

### How It Works

1. **Shell app** provides navigation and layout
2. Child apps loaded in `<iframe>` elements
3. Complete isolation - separate DOM, CSS, JavaScript contexts
4. Communication via `postMessage` API
5. Shell switches iframes based on navigation

### Implementation Details

**Shell App**:
```javascript
function Shell() {
  const [currentApp, setCurrentApp] = useState('app1');

  return (
    <div>
      <nav>
        <button onClick={() => setCurrentApp('app1')}>App 1</button>
        <button onClick={() => setCurrentApp('app2')}>App 2</button>
      </nav>

      <iframe
        src={`/${currentApp}/`}
        style={{
          width: '100%',
          height: 'calc(100vh - 60px)',
          border: 'none'
        }}
        onLoad={(e) => {
          // Send config to iframe
          e.target.contentWindow.postMessage({
            type: 'CONFIG',
            data: { userId: '123', theme: 'dark' }
          }, '*');
        }}
      />
    </div>
  );
}
```

**Child App (receiving messages)**:
```javascript
// In child app
window.addEventListener('message', (event) => {
  if (event.data.type === 'CONFIG') {
    console.log('Received config:', event.data.data);
  }
});

// Sending message to parent
window.parent.postMessage({ type: 'NAVIGATION', route: '/dashboard' }, '*');
```

### Pros

✅ **Complete isolation** - CSS, JS, global scope all separate
✅ **Zero code changes** - Apps work as-is in iframe
✅ **Framework agnostic** - Any tech stack works
✅ **Security** - Sandboxed execution environment
✅ **Legacy integration** - Perfect for old apps that can't be modified
✅ **No build changes** - Apps build normally

### Cons

❌ **Poor UX** - Scrolling issues, back button problems
❌ **Mobile issues** - Iframes behave poorly on mobile
❌ **SEO challenges** - Content in iframes not indexed well
❌ **Accessibility problems** - Screen readers struggle with iframes
❌ **Complex communication** - postMessage API is cumbersome
❌ **Authentication complexity** - Cookies/tokens across frames
❌ **Performance overhead** - Each iframe = separate browser context
❌ **Layout challenges** - Sizing iframes correctly is hard
❌ **Feels outdated** - Iframes have negative perception
❌ **Deep linking issues** - Hard to link to iframe content

### Trade-offs

**You gain**: Total isolation, security, legacy integration
**You lose**: Good UX, accessibility, modern feel

### When to Use

✅ **Good when**:
- Integrating legacy apps that can't be modified
- Extreme security isolation required
- Apps from completely untrusted sources
- Temporary solution during migration

❌ **Avoid when**:
- Building new modern apps
- Good UX is important
- Mobile support is critical
- SEO matters
- Accessibility is required

### Cost & Complexity

- **Implementation**: 🟢 Simple (1-2 days)
- **Maintenance**: 🟡 Medium (communication layer)
- **Learning Curve**: 🟢 Minimal
- **Infrastructure**: Standard hosting

---

## Decision Framework

### Use This Flow Chart

```
Start: Need micro-frontends?
│
├─> Do you control how ALL apps are built?
│   │
│   ├─> NO → Reverse Proxy Pattern ⭐
│   │
│   └─> YES
│       │
│       └─> Are all apps using same framework & version?
│           │
│           ├─> NO → Reverse Proxy Pattern ⭐
│           │
│           └─> YES
│               │
│               └─> Do all apps use Webpack 5+?
│                   │
│                   ├─> NO → Application Shell Pattern
│                   │
│                   └─> YES
│                       │
│                       └─> Is bundle optimization critical?
│                           │
│                           ├─> YES → Module Federation
│                           │
│                           └─> NO → Application Shell Pattern
```

### Quick Decision Matrix

Choose **Reverse Proxy** if ANY of these apply:
- ❓ Apps use different frameworks or versions
- ❓ Apps use different build tools (Vite, Webpack, Rollup)
- ❓ You don't control how apps are built
- ❓ Apps are delivered as Docker containers
- ❓ Complete independence is highest priority
- ❓ Legacy apps that can't be modified
- ❓ Multiple external teams with no coordination

Choose **Application Shell** if ALL of these apply:
- ✓ All apps use same framework (e.g., all React 18)
- ✓ You control all app builds
- ✓ Willing to coordinate on breaking changes
- ✓ Need shared state/authentication
- ✓ SPA experience is important

Choose **Module Federation** if ALL of these apply:
- ✓ All apps use Webpack 5+
- ✓ Same framework across all apps
- ✓ Bundle size optimization is critical
- ✓ Teams can coordinate on dependencies
- ✓ You control all builds

Choose **Iframes** if:
- ✓ Integrating legacy apps temporarily
- ✓ Security isolation is paramount
- ✓ UX is not a primary concern

---

## Hybrid Approaches

Real-world implementations often combine patterns:

### Hybrid 1: Reverse Proxy + Shared Components

```
Gateway routes to apps → Apps import shared component library
```

**Benefits**:
- Independence of reverse proxy
- Consistent UI from shared library
- Each app decides when to upgrade library

**Implementation**:
```bash
# Shared library published to npm
npm install @company/design-system

# Each app imports independently
import { Button, Input } from '@company/design-system';
```

### Hybrid 2: Module Federation + Reverse Proxy

```
Gateway routes to federated apps → Federation for same-framework apps
```

**Benefits**:
- Can integrate non-federated legacy apps via proxy
- New apps use federation for optimization
- Gradual migration path

### Hybrid 3: Application Shell + Iframes

```
Shell app → Federated child apps + Legacy apps in iframes
```

**Benefits**:
- Modern apps get SPA experience
- Legacy apps isolated in iframes
- Migration strategy from old to new

---

## Real-World Examples

### Reverse Proxy Pattern

**Spotify**: Different squads own different sections (browse, search, library), each deployed independently behind routing layer.

**Amazon**: Different services (product pages, checkout, account) are separate apps routed via CloudFront.

**Zalando**: Fashion retailer uses Nginx routing to independent frontend apps per team.

### Application Shell Pattern

**SAP**: Unified shell (Launchpad) loads different SAP modules dynamically.

**Atlassian**: Confluence uses host app to load plugins/extensions.

### Module Federation Pattern

**ByteDance** (TikTok parent): Uses Module Federation across multiple products.

**Microsoft Teams**: Exploring Module Federation for app extensibility.

### Iframe Pattern

**WordPress Admin**: Plugins often run in iframes for isolation.

**Banking Apps**: Legacy systems embedded in modern shells via iframes.

---

## Summary Recommendations

### For Your Requirements (from original brief)

Given your constraints:
1. ✅ Support ANY web app in future
2. ✅ Apps may be Angular or React (or other)
3. ✅ You do NOT control how apps are built
4. ✅ Apps may be Docker containers
5. ✅ Single domain (example.com/app1, example.com/app2)
6. ✅ Apps independently deployable
7. ✅ No code changes unless unavoidable

**Recommended Pattern: Reverse Proxy / Gateway** ⭐

This is the ONLY pattern that satisfies ALL your constraints.

**Why others don't work**:
- ❌ **Application Shell**: Requires code changes, framework coordination (violates #3)
- ❌ **Module Federation**: Requires Webpack 5+, framework lock-in (violates #2, #3)
- ❌ **Iframes**: Poor UX, not suitable for modern apps

### Migration Path

If you start with Reverse Proxy and later want more integration:

1. **Phase 1**: Reverse Proxy (immediate)
   - Get all apps working under single domain
   - Establish base path conventions
   - Independent deployments

2. **Phase 2**: Add Shared Library (months later)
   - Create shared component library
   - Apps gradually adopt when convenient
   - Still independent, better consistency

3. **Phase 3**: Gradual Federation (optional, years later)
   - IF all apps standardize on same tech
   - Migrate one app at a time to Module Federation
   - Keep reverse proxy for legacy apps

---

## Conclusion

**The right pattern depends on your specific constraints, team structure, and technical requirements.**

For maximum flexibility, independence, and ability to integrate ANY web app (your stated requirement), the **Reverse Proxy / Gateway Pattern** is the clear winner. It's the only pattern that doesn't require controlling how apps are built and supports true technology independence.

The trade-off (full page reloads between apps) is acceptable for the benefits gained: complete team autonomy, zero coordination overhead, and future-proof architecture.

---

**Document Version**: 1.0
**Last Updated**: 2026-01-15
**Implementation Demo**: This repository demonstrates Reverse Proxy Pattern with React, Angular, and Static apps.
