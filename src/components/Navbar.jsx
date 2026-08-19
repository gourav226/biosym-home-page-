import React, { useState } from "react"
import { Link } from "react-router-dom"

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  return (
    <>
      {/* Announcement bar */}
      <div className="announce-bar">
        <div className="announce-inner">
          <span className="announce-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2"/><path d="M12 6v6l4 2"/></svg>
            Premium Pharmaceutical Formulations
          </span>
          <span className="announce-divider">|</span>
          <span className="announce-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 3h4l1.5 5-2.2 1.6a14 14 0 0 0 5 5L16 12.5l5 1.5v4a2 2 0 0 1-2 2A17 17 0 0 1 4 5a2 2 0 0 1 2-2Z"/></svg>
            Partner Care: <strong>6266530793</strong>
          </span>
          <span className="announce-divider">|</span>
          <span className="announce-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16v16H4z"/><path d="m22 7-10 7L2 7"/></svg>
            support@biosympharma.com
          </span>
        </div>
      </div>

      {/* Main Header */}
      <header className="site-header" id="site-header">
        <div className="container">
          <div className="header-inner">
            {/* Logo */}
            <Link to="/" className="brand" aria-label="BIOSYM Pharma home">
              <span className="brand-text">
                <span className="brand-name">BIO<span className="accent">SYM</span></span>
                <span className="brand-tagline">Pharma Private Limited</span>
              </span>
            </Link>

            {/* General Search */}
            <div className="search-wrap">
              <form className="search-box" action="/products" method="get" role="search">
                <input type="search" name="q" placeholder="Search formulations, brands, or therapeutic segments..." aria-label="Search products" style={{paddingLeft: '20px'}} />
                <button className="btn btn-primary search-submit-btn" type="button" aria-label="Search">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
                </button>
              </form>
            </div>

            {/* Actions */}
            <div className="header-actions">
              <Link className="hdr-action-btn" to="/contact" style={{marginRight: '8px'}}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                <span className="hdr-action-label"><span style={{fontSize: '10px', opacity: 0.7}}>Let's Connect</span><br/>Contact Us</span>
              </Link>
              
              <Link className="btn btn-primary hide-sm" to="/franchise">
                Franchise Enquiry
              </Link>

              <button className="icon-btn burger" onClick={() => setMobileMenuOpen(true)} aria-label="Open menu">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
              </button>
            </div>
          </div>
        </div>

        {/* Main Nav */}
        <nav className="main-nav" aria-label="Primary">
          <div className="container">
            <Link className="nav-link active" to="/">Home</Link>
            <Link className="nav-link" to="/about">About Us</Link>
            <a className="nav-link" href="https://fastidious-liger-0b5ff9.netlify.app/" target="_blank" rel="noopener noreferrer">Our Products</a>
            <Link className="nav-link" to="/franchise">PCD Pharma Franchise</Link>
            <Link className="nav-link" to="/manufacturing">Contract Manufacturing</Link>
            <Link className="nav-link" to="/quality">Quality Assurance</Link>
            <Link className="nav-link" to="/contact">Contact Us</Link>
          </div>
        </nav>
      </header>

      {/* Mobile nav */}
      <div className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="sheet">
          <div className="sheet-head">
            <Link to="/" className="brand"><span className="brand-text"><span className="brand-name">BIO<span className="accent">SYM</span></span></span></Link>
            <button className="icon-btn" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
          <form className="search-box" action="/products" method="get">
            <input type="search" name="q" placeholder="Search formulations…" aria-label="Search" style={{paddingLeft: '16px'}} />
            <button className="btn btn-primary" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg></button>
          </form>
          
          <Link className="mobile-link" to="/">Home</Link>
          <Link className="mobile-link" to="/about">About Us</Link>
          <a className="mobile-link" href="https://fastidious-liger-0b5ff9.netlify.app/" target="_blank" rel="noopener noreferrer">Our Products</a>
          <Link className="mobile-link" to="/franchise">PCD Pharma Franchise</Link>
          <Link className="mobile-link" to="/manufacturing">Contract Manufacturing</Link>
          <Link className="mobile-link" to="/quality">Quality Assurance</Link>
          
          <div style={{borderTop: '1px solid var(--ink-100)', margin: '8px 0'}}></div>
          
          <Link className="btn btn-primary btn-block" to="/contact">Contact Us</Link>
        </div>
      </div>
    </>
  )
}