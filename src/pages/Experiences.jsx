import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { experiences } from "../data/experiences";

const Experiences = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Experiences" },
    { id: "Water Activities", name: "Water Activities" },
    { id: "Food & Drink", name: "Food & Drink" },
    { id: "Art & Culture", name: "Art & Culture" },
    { id: "Nature & Outdoors", name: "Nature & Outdoors" },
    { id: "Wellness", name: "Wellness" }
  ];

  const filteredExperiences = selectedCategory === "all" 
    ? experiences 
    : experiences.filter(exp => exp.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-gray-50 to-white pt-8 pb-12">
        <div className="max-w-[2520px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-20">
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold mb-3 sm:mb-4">
              Experiences
            </h1>
            <p className="text-lg sm:text-xl text-gray-600">
              Find unforgettable things to do near you
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
            <style jsx>{`
              .scrollbar-hide::-webkit-scrollbar {
                display: none;
              }
              .scrollbar-hide {
                -ms-overflow-style: none;
                scrollbar-width: none;
              }
            `}</style>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2.5 rounded-full whitespace-nowrap transition-all ${
                  selectedCategory === category.id
                    ? "bg-gray-900 text-white"
                    : "bg-white border border-gray-300 text-gray-700 hover:border-gray-900"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Experiences Grid */}
      <div className="max-w-[2520px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-20 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
          {filteredExperiences.map((experience) => (
            <div
              key={experience.id}
              className="group cursor-pointer"
            >
              {/* Image */}
              <div className="relative aspect-square mb-3 overflow-hidden rounded-xl">
                <img
                  src={experience.image}
                  alt={experience.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <button className="absolute top-3 right-3 p-2 bg-white/90 hover:bg-white rounded-full transition-colors">
                  <svg
                    className="w-5 h-5 text-gray-700"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </button>
              </div>

              {/* Content */}
              <div className="space-y-1">
                {/* Category & Duration */}
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span>{experience.category}</span>
                  <span>·</span>
                  <span>{experience.duration}</span>
                </div>

                {/* Title */}
                <h3 className="font-semibold text-gray-900 line-clamp-2 group-hover:underline">
                  {experience.title}
                </h3>

                {/* Location */}
                <p className="text-sm text-gray-600">{experience.location}</p>

                {/* Rating & Reviews */}
                <div className="flex items-center gap-1">
                  <svg
                    className="w-4 h-4 text-gray-900"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-sm font-semibold text-gray-900">
                    {experience.rating}
                  </span>
                  <span className="text-sm text-gray-600">
                    ({experience.reviews})
                  </span>
                </div>

                {/* Price */}
                <div className="pt-1">
                  <span className="font-semibold text-gray-900">
                    From ${experience.price}
                  </span>
                  <span className="text-gray-600"> / person</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results Message */}
        {filteredExperiences.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">
              No experiences found in this category
            </p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Experiences;
