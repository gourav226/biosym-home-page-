import React from 'react';
import { Link } from 'react-router-dom';

export const AboutSection = () => {
  return (
    <section className="section bg-white">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '48px', alignItems: 'center' }}>
          
          {/* Text Side */}
          <div>
            <span className="section-eyebrow">Who We Are</span>
            <h2 className="section-title">Pioneering Excellence in Pharmaceuticals</h2>
            <p className="hero-desc" style={{ marginBottom: '24px', opacity: 0.85, fontSize: '16px' }}>
              At BIOSYM Pharma Private Limited, we are driven by a singular mission: to enhance global healthcare through innovative, high-quality, and accessible pharmaceutical formulations. 
            </p>
            <p className="hero-desc" style={{ marginBottom: '32px', opacity: 0.85, fontSize: '16px' }}>
              With a state-of-the-art WHO-GMP certified manufacturing facility and a robust pan-India distribution network, we offer unmatched PCD franchise opportunities and contract manufacturing services that meet global standards.
            </p>
            
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <Link to="/about" className="btn btn-primary">
                Discover Our Journey
              </Link>
              <Link to="/contact" className="btn btn-outline" style={{ borderColor: 'var(--green-600)', color: 'var(--green-700)' }}>
                Partner With Us
              </Link>
            </div>
          </div>

          {/* Image Side */}
          <div style={{ position: 'relative' }}>
            <div style={{ 
              position: 'absolute', 
              top: '-20px', 
              left: '-20px', 
              right: '20px', 
              bottom: '20px', 
              background: 'var(--green-50)', 
              borderRadius: '24px', 
              zIndex: 0 
            }}></div>
            <img 
              src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="State of the art pharmaceutical laboratory" 
              style={{ 
                width: '100%', 
                height: 'auto', 
                borderRadius: '24px', 
                position: 'relative', 
                zIndex: 1, 
                boxShadow: 'var(--shadow-lg)' 
              }} 
            />
          </div>

        </div>
      </div>
    </section>
  );
};
