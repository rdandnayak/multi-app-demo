import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'

function Navigation() {
  const location = useLocation()

  const isActive = (path) => {
    return location.pathname === path ? 'active' : ''
  }

  return (
    <nav className="nav">
      <Link to="/" className={isActive('/react') || isActive('/react/')}>Home</Link>
      <Link to="/about" className={isActive('/react/about')}>About</Link>
      <Link to="/contact" className={isActive('/react/contact')}>Contact</Link>
    </nav>
  )
}

function App() {
  return (
    <BrowserRouter basename="/react">
      <div className="container">
        <header className="header">
          <h1>
            React Micro-Frontend
            <span className="badge">React + Vite</span>
          </h1>
          <p>Demonstrating base path: <code>/react/</code></p>
        </header>

        <Navigation />

        <main className="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>React Micro-Frontend | Built with Vite | Independently deployable</p>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App
