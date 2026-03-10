import { categories } from "../data/listings";
import { useState } from "react";

const Categories = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  return (
    <div className="border-b border-gray-200 bg-white sticky top-16 md:top-20 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8 overflow-x-auto py-4 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex flex-col items-center gap-2 min-w-fit pb-2 border-b-2 transition-all hover:text-gray-900 hover:border-gray-300 ${
                selectedCategory === category.id
                  ? "border-gray-900 text-gray-900"
                  : "border-transparent text-gray-500"
              }`}
            >
              <span className="text-2xl">{category.icon}</span>
              <span className="text-xs font-medium whitespace-nowrap">
                {category.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Filter Button */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden lg:block">
        <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-xl hover:border-gray-900 transition-colors bg-white">
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
            />
          </svg>
          <span className="text-xs font-medium">Filters</span>
        </button>
      </div>
    </div>
  );
};

export default Categories;
