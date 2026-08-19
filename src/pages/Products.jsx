import React from "react";
import { CategoryCardsSection } from "../components/CategoryCardsSection";

export const Products = () => {
  return (
    <main>
      <div className="page-header" style={{ background: 'var(--green-50)', padding: '60px 0', textAlign: 'center' }}>
        <div className="container">
          <h1 style={{ fontSize: '36px', fontWeight: '800', color: 'var(--ink-900)', marginBottom: '16px' }}>Our Formulations</h1>
          <p style={{ color: 'var(--ink-400)', fontSize: '18px', maxWidth: '600px', margin: '0 auto' }}>Explore our comprehensive range of high-quality pharmaceutical products across various therapeutic segments.</p>
        </div>
      </div>

      <CategoryCardsSection />

      <section className="section bg-white" style={{ minHeight: '40vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="section-title" style={{ marginBottom: '20px' }}>Explore Our Full Catalog</h2>
          <p style={{ fontSize: '18px', color: 'var(--ink-500)', marginBottom: '30px' }}>
            We have moved our product catalog to our new dedicated e-commerce store. 
            You can now view, inquire, and purchase our premium pharmaceutical formulations directly!
          </p>
          <a 
            href="https://fastidious-liger-0b5ff9.netlify.app/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-primary btn-lg"
            style={{ fontSize: '18px', padding: '15px 30px' }}
          >
            Visit Our E-Commerce Store
          </a>
        </div>
      </section>
    </main>
  );
};