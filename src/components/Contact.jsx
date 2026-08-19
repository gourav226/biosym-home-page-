import React from "react"
import { Link } from "react-router-dom"
import { siteConfig } from "../config/siteConfig"

export const Contact = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Contact Biosym Pharma
            </h2>
            <p className="text-gray-600 mb-8">
              {siteConfig.companyDescription || "Have questions or need support? We'd love to hear from you."}
            </p>

            <div className="space-y-4">
              <div className="flex items-start">
                <div className="w-8 h-8 rounded bg-primary-100 flex items-center justify-center flex-shrink-0 mr-4">
                  <svg
                    className="w-5 h-5 text-primary-600"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M2 3c-.5-.3-1-.3-1.5 0L0 9v6c0 .5.5 1 1 1h17c.5 0 1-.5 1-1v-6l-2-2-1-1-2 2v-6l-2-2zm16.5 11.2l-7.2-3.1 2.3-5.1 5.2.07-3.4 4.8 4.3-.72-5.8 2.2zm-11.14 2.07l-.72-.05-2.3 3.88 3.16 2.25.63-5.85-5.82-.25z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-gray-900">{siteConfig.address || "123 Healthcare Avenue, Biomedical Park, Mumbai - 400001, Maharashtra, India"}</p>
                  <p className="text-gray-500 text-sm">{siteConfig.businessHours || "Mon - Sat: 9:00 AM - 6:00 PM"}</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-8 h-8 rounded bg-primary-100 flex items-center justify-center flex-shrink-0 mr-4">
                  <svg
                    className="w-5 h-5 text-primary-600"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 00-8.63-3.07 19.5 19.5 0 00-6 0 19.79 19.79 0 00-8.63 3.07A2 2 0 014.11 21v-3" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-gray-900">{siteConfig.phone || "+91-98765-43210"}</p>
                  <p className="text-gray-500 text-sm">{siteConfig.email || "contact@biosympharma.com"}</p>
                </div>
              </div>
            </div>
          </div>

          <div className space-y-4>
            <h3 className="font-medium text-gray-900 mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-gray-600 hover:text-primary-600 transition-colors text-sm"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-gray-600 hover:text-primary-600 transition-colors text-sm"
                >
                  About
                </Link>
              </li>
              <li>
                <a
                  href="https://fastidious-liger-0b5ff9.netlify.app/"
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-primary-600 transition-colors text-sm"
                >
                  Products
                </a>
              </li>
              <li>
                <Link
                  to="/quality"
                  className="text-gray-600 hover:text-primary-600 transition-colors text-sm"
                >
                  Quality
                </Link>
              </li>
              <li>
                <Link
                  to="/why-us"
                  className="text-gray-600 hover:text-primary-600 transition-colors text-sm"
                >
                  Why Us
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}