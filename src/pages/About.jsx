import React from "react"
import { aboutContent } from "../data/aboutContent"

export const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                {aboutContent.heading}
              </h2>
              {aboutContent.companyDescription && (
                <p className="text-gray-600 text-lg mb-6">
                  {aboutContent.companyDescription}
                </p>
              )}

              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-gray-900 mb-3">Mission</h3>
                  <p className="text-gray-600">{aboutContent.mission}</p>
                </div>

                <div>
                  <h3 className="font-medium text-gray-900 mb-3">Vision</h3>
                  <p className="text-gray-600">{aboutContent.vision}</p>
                </div>

                <div>
                  <h3 className="font-medium text-gray-900 mb-3">Values</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                    {aboutContent.values.map((value, index) => (
                      <li key={index}>{value}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {aboutContent.cta && (
                <a
                  href="/"
                  className="mt-6 inline-block bg-primary-600 text-white px-6 py-3 rounded-full font-medium text-lg hover:bg-primary-700 transition-colors"
                >
                  {aboutContent.cta.text}
                </a>
              )}
            </div>

            <div>
              <img
                src={aboutContent.aboutImage}
                alt={aboutContent.heading}
                className="rounded-2xl w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}