import React from "react"

export const PromotionalBanner = () => {
  return (
    <div className="w-full bg-[#0B2136] overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16 flex flex-col md:flex-row items-center justify-between relative z-10">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 md:gap-12 w-full">
          {/* Bottles Graphic (simulated with CSS/placeholders if images aren't available, but we can just use an empty box or text for now, or just the text) */}
          <div className="flex-1">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
              Discover Quality Healthcare Products
            </h2>
            <p className="text-gray-300 text-sm md:text-base max-w-lg">
              Explore our wide range of trusted pharmaceutical & healthcare solutions.
            </p>
          </div>
          
          <div>
            <a 
              href="https://fastidious-liger-0b5ff9.netlify.app/" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary-700 hover:bg-primary-800 text-white px-8 py-3 rounded-full font-medium transition-colors border border-primary-600"
            >
              Shop Now &rarr;
            </a>
          </div>
        </div>

      </div>
      
      {/* Background Graphic elements to simulate leaves on right */}
      <div className="absolute top-0 right-0 h-full w-64 opacity-20 bg-gradient-to-l from-green-500 to-transparent pointer-events-none"></div>
    </div>
  )
}