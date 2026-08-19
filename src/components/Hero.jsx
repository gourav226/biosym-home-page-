import React, { useState, useEffect } from "react"
import { Link } from "react-router-dom"

export const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  // Auto-slide effect could be added here if there were multiple slides,
  // but for the exact clone, the reference just had one active slide shown with dots

  return (
    <section className="hero-slider" id="hero">
      <div className="hero-slides">
        <div className="hero-slide active">
          <div className="container">
            <div className="hero-slide-inner">
              <div className="hero-slide-content">
                <span className="hero-eyebrow">WHO-GMP Certified</span>
                <h1>
                  Excellence in <br />
                  <span className="brand-hero">Pharmaceuticals</span>
                </h1>
                <p className="hero-tagline">Quality Formulations. Global Standards.</p>
                <p className="hero-desc">
                  Partner with BIOSYM Pharma for premium contract manufacturing, PCD franchise opportunities, and high-efficacy therapeutic solutions.
                </p>
                <a href="https://fastidious-liger-0b5ff9.netlify.app/" target="_blank" rel="noopener noreferrer" className="btn-hero">
                  View Product Catalog 
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </a>
                <div className="hero-gstin">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg> 
                  GSTIN: 23BMMPA8550M1ZI
                </div>
              </div>
              <div className="hero-slide-art">
                <div className="hero-art-blob"></div>
                <div className="hero-art-products">
                  <img 
                    src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                    alt="Medicine" 
                    className="hero-art-img hero-art-img-1" 
                  />
                  <div className="hero-art-img hero-art-img-2 hero-art-card">
                    <div style={{fontSize: '40px', marginBottom: '8px'}}>💊</div>
                    <div style={{fontSize: '13px', fontWeight: 700, color: '#fff'}}>100% Genuine</div>
                  </div>
                  <div className="hero-art-img hero-art-img-3 hero-art-card">
                    <div style={{fontSize: '32px', marginBottom: '8px'}}>🚀</div>
                    <div style={{fontSize: '12px', fontWeight: 700, color: '#fff'}}>Fast Delivery</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Slider Controls */}
      <button className="slider-btn slider-prev" aria-label="Previous slide">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m15 18-6-6 6-6"/></svg>
      </button>
      <button className="slider-btn slider-next" aria-label="Next slide">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m9 18 6-6-6-6"/></svg>
      </button>
      <div className="slider-dots">
        <button className="slider-dot active" aria-label="Go to slide 1"></button>
        <button className="slider-dot" aria-label="Go to slide 2"></button>
        <button className="slider-dot" aria-label="Go to slide 3"></button>
      </div>
    </section>
  )
}