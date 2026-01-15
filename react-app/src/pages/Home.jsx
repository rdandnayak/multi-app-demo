function Home() {
  return (
    <div>
      <h2>Welcome to the React Micro-Frontend</h2>

      <div className="info-box">
        <h3>About This App</h3>
        <p>
          This is a React application built with Vite and React Router, demonstrating
          how to configure a React app to work as a micro-frontend with a specific base path.
        </p>
      </div>

      <div className="info-box">
        <h3>Key Configuration</h3>
        <p>The critical configuration for this React app includes:</p>
        <div className="code-block">
{`// vite.config.js
export default defineConfig({
  plugins: [react()],
  base: '/react/',  // Base path for all assets
  build: { outDir: 'dist' }
})`}
        </div>
        <div className="code-block">
{`// App.jsx
<BrowserRouter basename="/react">
  <Routes>...</Routes>
</BrowserRouter>`}
        </div>
      </div>

      <div className="info-box">
        <h3>How It Works</h3>
        <ul>
          <li><strong>Vite base path:</strong> Ensures all static assets (JS, CSS) are loaded from <code>/react/</code></li>
          <li><strong>Router basename:</strong> Makes React Router aware of the base path for routing</li>
          <li><strong>Nginx proxy:</strong> Routes requests from <code>/react/*</code> to this container</li>
          <li><strong>Client-side routing:</strong> Handles all routes within this app without page reloads</li>
        </ul>
      </div>

      <h3>Navigation</h3>
      <p>Try navigating to:</p>
      <ul>
        <li>Home (current page)</li>
        <li>About - Learn about the architecture</li>
        <li>Contact - See deployment information</li>
      </ul>

      <a href="/" className="back-link">← Back to Gateway Home</a>
    </div>
  )
}

export default Home
