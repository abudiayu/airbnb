import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HorizontalListings from "../components/HorizontalListings";
import { experiences } from "../data/experiences";
import { cityExperiences } from "../data/cityExperiences";

// Map experiences to the shape PropertyCard expects, keeping extra fields for ExperienceModal
const toListingShape = (exp) => ({
  id: exp.id,
  title: exp.title,
  location: exp.location,
  image: exp.image,
  images: exp.images || [exp.image],
  price: exp.price,
  rating: exp.rating,
  reviews: exp.reviews,
  date: exp.duration,
  isSuperhost: false,
  // Extra fields used by ExperienceModal
  description: exp.description,
  included: exp.included,
  host: exp.host,
  category: exp.category,
});

const CATEGORIES = [
  { id: "all", name: "All Experiences" },
  { id: "Water Activities", name: "Water Activities" },
  { id: "Food & Drink", name: "Food & Drink" },
  { id: "Art & Culture", name: "Art & Culture" },
  { id: "Nature & Outdoors", name: "Nature & Outdoors" },
  { id: "Wellness", name: "Wellness" },
];

const Experiences = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filtered = (
    selectedCategory === "all"
      ? experiences
      : experiences.filter((e) => e.category === selectedCategory)
  ).map(toListingShape);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <div className="bg-gradient-to-b from-gray-50 to-white pt-8 pb-6">
        <div className="max-w-[2520px] mx-auto px-10 sm:px-12 lg:px-16">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold mb-2">Experiences</h1>
          <p className="text-lg sm:text-xl text-gray-600 mb-6">Find unforgettable things to do</p>

          {/* Category Filter */}
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-all ${
                  selectedCategory === cat.id
                    ? "bg-gray-900 text-white"
                    : "bg-white border border-gray-300 text-gray-700 hover:border-gray-900"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Filtered results */}
      <HorizontalListings
        title={CATEGORIES.find((c) => c.id === selectedCategory)?.name ?? "All Experiences"}
        listings={filtered}
        showSeeAll={false}
        modalType="experience"
      />

      {/* Popular with travelers — city sections */}
      <div className="max-w-[2520px] mx-auto px-10 sm:px-12 lg:px-16 pt-6 pb-2">
        <h2 className="text-2xl font-semibold">Popular with travelers from your area</h2>
      </div>

      {cityExperiences.map((group) => (
        <HorizontalListings
          key={group.city}
          title={`Experiences in ${group.city}`}
          listings={group.items.map((e) => ({
            ...e,
            date: "",
            images: [e.image],
            isSuperhost: e.isSuperhost,
          }))}
          showSeeAll={true}
          modalType="experience"
        />
      ))}


      <Footer />
    </div>
  );
};

export default Experiences;
