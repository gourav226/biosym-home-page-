import React, { useState } from "react"
import { faq } from "../data/faq"

export const Faq = () => {
  const activeFaqs = faq.filter((f) => f.active)
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="py-16 md:py-24 bg-gray-50 border-t border-gray-100">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px bg-gray-300 w-16"></div>
            <h2 className="text-2xl md:text-3xl font-bold text-primary-800">
              Frequently Asked Questions
            </h2>
            <div className="h-px bg-gray-300 w-16"></div>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions about Biosym Pharma products and services.
          </p>
        </div>

        <div className="space-y-4">
          {activeFaqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.id}
                className={`border rounded-xl transition-all duration-300 ${isOpen ? 'bg-white shadow-md border-primary-200' : 'bg-gray-50 border-gray-200 hover:border-primary-300'}`}
              >
                <button
                  className="w-full text-left px-6 py-4 text-gray-800 font-semibold text-[15px] flex justify-between items-center rounded-xl focus:outline-none"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                >
                  <span className={isOpen ? 'text-primary-700' : ''}>{item.question}</span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-500'}`}>
                    <svg
                      className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                      fill="none" viewBox="0 0 24 24" stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>
                
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <div className="px-6 pb-5 text-gray-600 text-sm leading-relaxed border-t border-gray-50 mt-2 pt-4">
                    {item.answer}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}