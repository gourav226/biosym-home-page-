import React from "react"
import { qualityContent } from "../data/qualityContent"

export const QualitySection = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="absolute inset-0 bg-primary-600 rounded-2xl transform -translate-x-3 translate-y-3 -z-10"></div>
            <img
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800"
              alt="Quality manufacturing process"
              className="rounded-2xl w-full h-[400px] object-cover shadow-xl border-4 border-white"
              loading="lazy"
            />
          </div>

          <div className="order-1 lg:order-2">
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary-700 font-semibold text-sm mb-4">
              Our Commitment
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
              {qualityContent.heading}
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              {qualityContent.description}
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {qualityContent.qualityPoints && qualityContent.qualityPoints.map((point, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-gray-700 font-medium text-sm leading-snug">
                    {point}
                  </p>
                </div>
              ))}
            </div>

            {qualityContent.cta && (
              <a
                href={qualityContent.cta.url || "/quality"}
                className="inline-flex items-center gap-2 bg-primary-700 text-white px-8 py-3.5 rounded-full font-medium hover:bg-primary-800 transition-colors shadow-lg shadow-primary-700/30"
              >
                {qualityContent.cta.text}
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}