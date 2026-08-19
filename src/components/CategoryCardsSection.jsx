import React from "react"
import { Link } from "react-router-dom"

export const CategoryCardsSection = () => {
  return (
    <section className="section section-categories">
      <div className="container">
        <div className="section-head section-head-center">
          <div>
            <span className="section-eyebrow">Our Focus</span>
            <h2 className="section-title">Therapeutic Segments</h2>
          </div>
        </div>
        
        <div className="cat-circle-grid">
          <Link to="/products?category=antibiotics" className="cat-circle-card">
            <div className="cat-circle-img">
              <div className="cat-glow" style={{background: 'var(--blue-600)'}}></div>
              <div className="cat-emoji">🦠</div>
            </div>
            <div className="cat-circle-body">
              <h3>Antibiotics</h3>
              <p className="cat-circle-sub">Broad-spectrum</p>
              <span className="cat-circle-link">View Range &rarr;</span>
            </div>
          </Link>
          <Link to="/products?category=cardiac" className="cat-circle-card">
            <div className="cat-circle-img">
              <div className="cat-glow" style={{background: 'var(--green-600)'}}></div>
              <div className="cat-emoji">🫀</div>
            </div>
            <div className="cat-circle-body">
              <h3>Cardiac</h3>
              <p className="cat-circle-sub">Cardiovascular Care</p>
              <span className="cat-circle-link">View Range &rarr;</span>
            </div>
          </Link>
          <Link to="/products?category=analgesics" className="cat-circle-card">
            <div className="cat-circle-img">
              <div className="cat-glow" style={{background: '#f59e0b'}}></div>
              <div className="cat-emoji">💊</div>
            </div>
            <div className="cat-circle-body">
              <h3>Analgesics</h3>
              <p className="cat-circle-sub">Pain Management</p>
              <span className="cat-circle-link">View Range &rarr;</span>
            </div>
          </Link>
          <Link to="/products?category=nutritional" className="cat-circle-card">
            <div className="cat-circle-img">
              <div className="cat-glow" style={{background: '#ec4899'}}></div>
              <div className="cat-emoji">⚡</div>
            </div>
            <div className="cat-circle-body">
              <h3>Nutritional</h3>
              <p className="cat-circle-sub">Vitamins & Supplements</p>
              <span className="cat-circle-link">View Range &rarr;</span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}
