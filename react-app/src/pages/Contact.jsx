function Contact() {
  return (
    <div>
      <h2>Deployment & Integration</h2>

      <div className="info-box">
        <h3>Repository Structure</h3>
        <div className="code-block">
{`micro-front-demo/
├── gateway/          → Nginx reverse proxy
├── react-app/        → This app (React + Vite)
├── angular-app/      → Angular standalone
├── static-app/       → Vanilla HTML/JS
└── docker-compose.yml`}
        </div>
      </div>

      <div className="info-box">
        <h3>Path-Based Routing</h3>
        <p>The gateway routes requests based on URL path prefixes:</p>
        <ul>
          <li><code>/react/*</code> → React App container (this app)</li>
          <li><code>/angular/*</code> → Angular App container</li>
          <li><code>/static/*</code> → Static App container</li>
        </ul>
      </div>

      <div className="info-box">
        <h3>Try Other Micro-Frontends</h3>
        <p>Navigate to other applications to see the architecture in action:</p>
        <ul>
          <li><a href="/">Gateway Home</a> - Landing page with overview</li>
          <li><a href="/angular/">Angular App</a> - TypeScript-based framework</li>
          <li><a href="/static/">Static App</a> - Pure HTML/CSS/JS</li>
          <li><a href="/react/">React App</a> - (current app)</li>
        </ul>
        <p><em>Note: Navigating between apps triggers a full page reload - this is the trade-off for complete independence.</em></p>
      </div>

      <div className="info-box">
        <h3>Deployment Options</h3>
        <p><strong>Local Development:</strong></p>
        <div className="code-block">
{`docker-compose up
# Access at http://localhost:8080/react/`}
        </div>

        <p><strong>Production (Railway.app):</strong></p>
        <ul>
          <li>Create separate Railway service for this app</li>
          <li>Set root directory to <code>react-app</code></li>
          <li>Railway auto-detects Dockerfile and builds</li>
          <li>Gateway service proxies to internal URL</li>
        </ul>
      </div>

      <div className="info-box">
        <h3>Independent Deployment Benefits</h3>
        <ul>
          <li><strong>Zero Coordination:</strong> Deploy this app without touching others</li>
          <li><strong>Technology Freedom:</strong> Upgrade React version independently</li>
          <li><strong>Team Autonomy:</strong> Different teams own different apps</li>
          <li><strong>Failure Isolation:</strong> Bug in one app doesn't break others</li>
          <li><strong>Incremental Updates:</strong> Roll out changes gradually</li>
        </ul>
      </div>

      <h3>Environment Information</h3>
      <p>Current environment details:</p>
      <ul>
        <li><strong>Framework:</strong> React 18.2+</li>
        <li><strong>Build Tool:</strong> Vite 5.0+</li>
        <li><strong>Router:</strong> React Router v6</li>
        <li><strong>Base Path:</strong> /react/</li>
        <li><strong>Container:</strong> nginx:alpine</li>
      </ul>

      <a href="/" className="back-link">← Back to Gateway Home</a>
    </div>
  )
}

export default Contact
