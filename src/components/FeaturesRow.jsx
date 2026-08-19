import React from 'react';

export const FeaturesRow = () => {
  return (
    <section className="section-trust">
      <div className="container">
        <div className="trust-grid">
          <div className="trust-item">
            <div className="trust-icon" style={{background: 'var(--blue-50)', color: 'var(--blue-600)'}}>
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                <path d="m9 12 2 2 4-4"/>
              </svg>
            </div>
            <div>
              <div className="trust-title">WHO-GMP Certified</div>
              <div className="trust-sub">Global quality standards</div>
            </div>
          </div>
          <div className="trust-item">
            <div className="trust-icon" style={{background: 'var(--green-100)', color: 'var(--green-700)'}}>
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
                <polyline points="10 9 9 9 8 9"/>
              </svg>
            </div>
            <div>
              <div className="trust-title">DCGI Approved</div>
              <div className="trust-sub">100% compliant formulations</div>
            </div>
          </div>
          <div className="trust-item">
            <div className="trust-icon" style={{background: '#fef3c7', color: '#d97706'}}>
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            </div>
            <div>
              <div className="trust-title">Monopoly Rights</div>
              <div className="trust-sub">Exclusive PCD franchise</div>
            </div>
          </div>
          <div className="trust-item">
            <div className="trust-icon" style={{background: '#fee2e2', color: '#dc2626'}}>
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <div>
              <div className="trust-title">Timely Dispatch</div>
              <div className="trust-sub">Pan-India network</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
