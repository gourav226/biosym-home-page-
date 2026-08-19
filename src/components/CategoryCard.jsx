import React from "react"
import { productCategories } from "../data/productCategories"

export const CategoryCard = () => {
  const activeCategories = productCategories.filter((c) => c.active)

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {activeCategories.map((category) => (
        <div
          key={category.id}
          className="group rounded-xl border-2 border-transparent hover:border-primary-200 transition-colors bg-white p-6 hover:bg-primary-50"
        >
          <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center mb-4">
            <svg
              className="w-6 h-6 text-primary-600"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.21L7 14.14 2 9.27l6.9-1.02L12 2z" />
            </svg>
          </div>

          <h3 className="font-medium text-gray-900 text-center mb-2">
            {category.name}
          </h3>
          <p className="text-gray-500 text-center text-sm">
            {category.description}
          </p>

          <a
            href={category.ecommerceCategoryUrl || "/products"}
            className="mt-4 block text-primary-600 text-sm font-medium hover:underline"
          >
            {category.buttonText || "View All"}
          </a>
        </div>
      ))}
    </div>
  )
}