import React from 'react';
import { Link } from 'react-router-dom';

export const ServicesSection = () => {
  return (
    <section className="section bg-slate-50" style={{ background: '#f8fafc' }}>
      <div className="container">
        <div className="section-head section-head-center">
          <div>
            <span className="section-eyebrow">Our Expertise</span>
            <h2 className="section-title">Core Business Verticals</h2>
          </div>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
          
          {/* Service 1 */}
          <div style={{ background: '#fff', borderRadius: '16px', padding: '32px', boxShadow: 'var(--shadow-sm)', transition: 'all 0.3s ease', display: 'flex', flexDirection: 'column', gap: '16px' }} className="hover-shadow-lg">
            <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: 'var(--blue-50)', color: 'var(--blue-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </div>
            <h3 style={{ fontSize: '20px', fontWeight: '700', color: 'var(--ink-900)' }}>PCD Pharma Franchise</h3>
            <p style={{ color: 'var(--ink-400)', fontSize: '15px', lineHeight: '1.6', flex: 1 }}>
              Partner with a trusted brand. We offer exclusive monopoly rights, extensive marketing support, and a wide range of high-demand formulations for our franchise partners across India.
            </p>
            <Link to="/franchise" style={{ color: 'var(--green-600)', fontWeight: '600', display: 'inline-flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
              Explore Franchise Opportunities 
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m9 18 6-6-6-6"/></svg>
            </Link>
          </div>

          {/* Service 2 */}
          <div style={{ background: '#fff', borderRadius: '16px', padding: '32px', boxShadow: 'var(--shadow-sm)', transition: 'all 0.3s ease', display: 'flex', flexDirection: 'column', gap: '16px' }} className="hover-shadow-lg">
            <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: 'var(--green-50)', color: 'var(--green-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
              </svg>
            </div>
            <h3 style={{ fontSize: '20px', fontWeight: '700', color: 'var(--ink-900)' }}>Third-Party Manufacturing</h3>
            <p style={{ color: 'var(--ink-400)', fontSize: '15px', lineHeight: '1.6', flex: 1 }}>
              Leverage our state-of-the-art WHO-GMP certified facilities for bulk production. We guarantee stringent quality control, timely delivery, and scalable manufacturing solutions.
            </p>
            <Link to="/manufacturing" style={{ color: 'var(--green-600)', fontWeight: '600', display: 'inline-flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
              Request a Manufacturing Quote
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m9 18 6-6-6-6"/></svg>
            </Link>
          </div>

          {/* Service 3 */}
          <div style={{ background: '#fff', borderRadius: '16px', padding: '32px', boxShadow: 'var(--shadow-sm)', transition: 'all 0.3s ease', display: 'flex', flexDirection: 'column', gap: '16px' }} className="hover-shadow-lg">
            <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: '#fef3c7', color: '#d97706', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                <path d="M9 12l2 2 4-4"/>
              </svg>
            </div>
            <h3 style={{ fontSize: '20px', fontWeight: '700', color: 'var(--ink-900)' }}>Quality & Compliance</h3>
            <p style={{ color: 'var(--ink-400)', fontSize: '15px', lineHeight: '1.6', flex: 1 }}>
              Quality is the cornerstone of our operations. All formulations are manufactured under strict DCGI compliance, utilizing premium active pharmaceutical ingredients (APIs).
            </p>
            <Link to="/quality" style={{ color: 'var(--green-600)', fontWeight: '600', display: 'inline-flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
              Learn About Our Standards
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m9 18 6-6-6-6"/></svg>
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
};
