import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Contact from './pages/Contact'
import About from './pages/About'

export default function App() {
  return (
    <div data-testid="app-root" className="app-dark">
      <header className="site-header" role="banner">
        <nav aria-label="Main navigation" className="nav" data-testid="nav">
          <h1 className="logo" data-testid="logo">joe_renegade03</h1>
          <ul className="nav-list">
            <li><Link to="/" data-testid="link-contact">Contact</Link></li>
            <li><Link to="/about" data-testid="link-about">About</Link></li>
          </ul>
        </nav>
      </header>

      <main id="main" tabIndex={-1} data-testid="main-content">
        <Routes>
          <Route path="/" element={<Contact />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>

      <footer className="site-footer" role="contentinfo" data-testid="footer">
        <p>© {new Date().getFullYear()} joe_renegade03 — Built with accessibility and validation.</p>
      </footer>
    </div>
  )
}
