import React from 'react';

export const Newsletter = () => {
  return (
    <section className="section-newsletter">
      <div className="container">
        <div className="newsletter-card">
          <div className="newsletter-content">
            <h2>Partner With Us</h2>
            <p>Enter your email to receive our complete product catalog and PCD franchise details directly in your inbox.</p>
            <form className="newsletter-form">
              <input type="email" className="input" placeholder="Enter your business email" required />
              <button type="button" className="btn btn-primary" style={{background: '#fff', color: 'var(--green-700)'}}>
                Request Catalog
              </button>
            </form>
          </div>
          <div className="newsletter-art hide-sm">
            <div style={{fontSize: '100px', lineHeight: 1, filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.15))', transform: 'rotate(10deg)'}}>
              🤝
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
