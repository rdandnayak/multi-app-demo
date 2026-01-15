function About() {
  return (
    <div>
      <h2>About the React Micro-Frontend</h2>

      <div className="info-box">
        <h3>Technology Stack</h3>
        <ul>
          <li><strong>React 18</strong> - Modern React with hooks and concurrent features</li>
          <li><strong>Vite</strong> - Next-generation frontend tooling for blazing fast builds</li>
          <li><strong>React Router v6</strong> - Declarative routing for React applications</li>
          <li><strong>Docker</strong> - Multi-stage build for optimized production images</li>
        </ul>
      </div>

      <div className="info-box">
        <h3>Build Process</h3>
        <p>This app uses a multi-stage Docker build:</p>
        <div className="code-block">
{`# Stage 1: Build
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Serve with nginx
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80`}
        </div>
        <p>This produces a minimal production image with only the built assets and nginx.</p>
      </div>

      <div className="info-box">
        <h3>Advantages of Vite</h3>
        <ul>
          <li><strong>Fast builds:</strong> Native ES modules for instant HMR</li>
          <li><strong>Optimized output:</strong> Rollup-based production builds</li>
          <li><strong>Simple config:</strong> Minimal configuration needed</li>
          <li><strong>Modern by default:</strong> Targets modern browsers for smaller bundles</li>
        </ul>
      </div>

      <div className="info-box">
        <h3>Comparison with Other Micro-Frontends</h3>
        <ul>
          <li><strong>React App (current):</strong> Modern build tools, component-based</li>
          <li><strong>Angular App:</strong> Full framework with TypeScript, opinionated structure</li>
          <li><strong>Static App:</strong> Zero build step, pure HTML/CSS/JS</li>
        </ul>
        <p>All three coexist peacefully thanks to the reverse proxy architecture!</p>
      </div>

      <h3>Development Workflow</h3>
      <ol>
        <li>Make changes to React components</li>
        <li>Vite provides instant hot module replacement</li>
        <li>Build Docker image when ready</li>
        <li>Deploy independently - no coordination needed</li>
      </ol>

      <a href="/" className="back-link">← Back to Gateway Home</a>
    </div>
  )
}

export default About
