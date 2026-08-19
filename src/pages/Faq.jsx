import React from "react"
import { faq } from "../data/faq"

export const FaqPage = () => {
  const activeFaqs = faq.filter((f) => f.active)

  return (
    <div className="min-h-screen bg-white">
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-8">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Find answers to common questions about Biosym Pharma products and services.
            </p>
          </div>

          <div className="space-y-4">
            {activeFaqs.map((item) => (
              <div key={item.id} className="border rounded-lg bg-gray-50">
                <button
                  className="w-full text-left padding-y-3 text-gray-700 font-medium text-sm flex justify-between items-center rounded-lg hover:bg-primary-50 transition-colors"
                  aria-expanded="true"
                  aria-controls="faq-{item.order}"
                >
                  <span>{item.question}</span>
                  <svg
                    className="w-5 h-5 transition-transform duration-300"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </button>
                <div
                  id={`faq-${item.order}`}
                  className="px-4 pb-4 pt-2 text-gray-600 text-sm"
                >
                  {item.answer}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}