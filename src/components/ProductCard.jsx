import React from 'react';
import { Link } from 'react-router-dom';

export const ProductCard = ({ product }) => {
  const { id, name, category, image, isRx } = product || {};
  
  const safeId = id || 1;
  const safeName = name || "Premium Formulation";
  const safeCategory = category || "Therapeutic Segment";
  const safeImage = image || "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80";
  
  return (
    <div className="product-card">
      <div className="product-flags">
        {isRx && <span className="chip chip-warn">Rx</span>}
      </div>
      
      <Link to={`/product/${safeId}`} className="product-media">
        <img src={safeImage} alt={safeName} loading="lazy" />
      </Link>
      
      <div className="product-body">
        <span className="product-cat">{safeCategory}</span>
        
        <Link to={`/product/${safeId}`}>
          <h3 className="product-name" style={{fontSize: '15px'}}>{safeName}</h3>
        </Link>
        
        <p className="product-desc" style={{marginBottom: '16px'}}>High-efficacy formulation manufactured under WHO-GMP guidelines.</p>
        
        <div className="product-foot" style={{marginTop: 'auto', paddingTop: '0'}}>
          <Link to={`/contact?inquire=${safeId}`} className="btn btn-block btn-outline" style={{borderColor: 'var(--green-600)', color: 'var(--green-700)'}}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{width: '16px', height: '16px'}}>
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            Inquire Now
          </Link>
        </div>
      </div>
    </div>
  );
};