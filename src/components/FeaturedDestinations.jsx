import { useState } from "react";

const FeaturedDestinations = () => {
  const [activeTab, setActiveTab] = useState("popular");

  const tabs = [
    { id: "popular", label: "Popular" },
    { id: "arts", label: "Arts & culture" },
    { id: "beach", label: "Beach" },
    { id: "mountains", label: "Mountains" },
    { id: "outdoors", label: "Outdoors" },
    { id: "things", label: "Things to do" },
    { id: "travel", label: "Travel tips & inspiration" },
    { id: "apartments", label: "Airbnb-friendly apartments" }
  ];

  const destinations = {
    popular: [
      { name: "Corpus Christi", type: "Condo rentals" },
      { name: "Charlotte", type: "Monthly Rentals" },
      { name: "Cincinnati", type: "House rentals" },
      { name: "Philadelphia", type: "Apartment rentals" },
      { name: "Orange Beach", type: "Apartment rentals" },
      { name: "San Juan", type: "Vacation rentals" },
      { name: "Florida Keys", type: "Apartment rentals" },
      { name: "Chicago", type: "Villa rentals" },
      { name: "Pittsburgh", type: "Monthly Rentals" },
      { name: "Gulf Shores", type: "House rentals" },
      { name: "North Myrtle Beach", type: "Villa rentals" },
      { name: "Nice", type: "House rentals" },
      { name: "Savannah", type: "Monthly Rentals" },
      { name: "Manhattan", type: "Apartment rentals" },
      { name: "Kansas City", type: "Condo rentals" },
      { name: "Detroit", type: "Vacation rentals" },
      { name: "Albuquerque", type: "Vacation rentals" }
    ],
    arts: [
      { name: "Paris", type: "Museum tours" },
      { name: "Rome", type: "Art galleries" },
      { name: "Florence", type: "Cultural experiences" },
      { name: "Barcelona", type: "Architecture tours" },
      { name: "Vienna", type: "Opera houses" },
      { name: "London", type: "Theater district" },
      { name: "Amsterdam", type: "Art museums" },
      { name: "Berlin", type: "Contemporary art" },
      { name: "Madrid", type: "Cultural heritage" },
      { name: "Prague", type: "Historic architecture" },
      { name: "Athens", type: "Ancient history" },
      { name: "Istanbul", type: "Cultural fusion" }
    ],
    beach: [
      { name: "Malibu", type: "Beach houses" },
      { name: "Miami Beach", type: "Oceanfront condos" },
      { name: "Honolulu", type: "Beachfront villas" },
      { name: "Cancun", type: "Resort rentals" },
      { name: "Bali", type: "Beach bungalows" },
      { name: "Maldives", type: "Island resorts" },
      { name: "Phuket", type: "Tropical getaways" },
      { name: "Santorini", type: "Coastal villas" },
      { name: "Tulum", type: "Beach cabanas" },
      { name: "Ibiza", type: "Beach clubs" },
      { name: "Gold Coast", type: "Surf rentals" },
      { name: "Mykonos", type: "Seaside escapes" }
    ],
    mountains: [
      { name: "Aspen", type: "Ski chalets" },
      { name: "Whistler", type: "Mountain lodges" },
      { name: "Zermatt", type: "Alpine cabins" },
      { name: "Lake Tahoe", type: "Lakeside cabins" },
      { name: "Banff", type: "Mountain retreats" },
      { name: "Chamonix", type: "Ski apartments" },
      { name: "Vail", type: "Luxury chalets" },
      { name: "Interlaken", type: "Mountain homes" },
      { name: "Park City", type: "Ski condos" },
      { name: "Breckenridge", type: "Mountain cabins" },
      { name: "St. Moritz", type: "Alpine resorts" },
      { name: "Queenstown", type: "Adventure lodges" }
    ],
    outdoors: [
      { name: "Yellowstone", type: "Cabin rentals" },
      { name: "Yosemite", type: "Nature lodges" },
      { name: "Grand Canyon", type: "Desert retreats" },
      { name: "Patagonia", type: "Wilderness cabins" },
      { name: "Iceland", type: "Remote cottages" },
      { name: "New Zealand", type: "Farm stays" },
      { name: "Scottish Highlands", type: "Rural cottages" },
      { name: "Norwegian Fjords", type: "Waterfront cabins" },
      { name: "Canadian Rockies", type: "Mountain lodges" },
      { name: "Alaska", type: "Wilderness retreats" },
      { name: "Costa Rica", type: "Jungle lodges" },
      { name: "Tasmania", type: "Nature escapes" }
    ],
    things: [
      { name: "Tokyo", type: "Cultural experiences" },
      { name: "New York", type: "City tours" },
      { name: "Dubai", type: "Desert adventures" },
      { name: "Singapore", type: "Food tours" },
      { name: "Sydney", type: "Harbor activities" },
      { name: "Barcelona", type: "Walking tours" },
      { name: "Bangkok", type: "Street food tours" },
      { name: "Amsterdam", type: "Canal cruises" },
      { name: "San Francisco", type: "Wine country tours" },
      { name: "Melbourne", type: "Coffee culture" },
      { name: "Lisbon", type: "Historic tours" },
      { name: "Copenhagen", type: "Bike tours" }
    ],
    travel: [
      { name: "Budget Travel Tips", type: "Money-saving guides" },
      { name: "Solo Travel", type: "Safety & planning" },
      { name: "Family Vacations", type: "Kid-friendly tips" },
      { name: "Digital Nomad", type: "Remote work guides" },
      { name: "Sustainable Travel", type: "Eco-friendly tips" },
      { name: "First-Time Travelers", type: "Getting started" },
      { name: "Luxury Travel", type: "Premium experiences" },
      { name: "Adventure Travel", type: "Thrill-seeker guides" },
      { name: "Cultural Immersion", type: "Local experiences" },
      { name: "Food & Wine", type: "Culinary journeys" },
      { name: "Photography Travel", type: "Best photo spots" },
      { name: "Wellness Retreats", type: "Relaxation guides" }
    ],
    apartments: [
      { name: "Austin", type: "Pet-friendly apartments" },
      { name: "Seattle", type: "Long-term rentals" },
      { name: "Portland", type: "Downtown apartments" },
      { name: "Denver", type: "Mountain-view units" },
      { name: "Boston", type: "Historic apartments" },
      { name: "Washington DC", type: "Capitol area rentals" },
      { name: "San Diego", type: "Coastal apartments" },
      { name: "Nashville", type: "Music district rentals" },
      { name: "Phoenix", type: "Desert apartments" },
      { name: "Atlanta", type: "Urban rentals" },
      { name: "Minneapolis", type: "Lakeside apartments" },
      { name: "Miami", type: "Beachfront condos" }
    ]
  };

  const currentDestinations = destinations[activeTab] || destinations.popular;

  return (
    <div className="max-w-[2520px] mx-auto px-4 sm:px-6 lg:px-10 py-12 bg-gray-50 border-t border-gray-200">
      {/* Section Header */}
      <h2 className="text-2xl font-semibold text-gray-900 mb-8">
        Inspiration for future getaways
      </h2>

      {/* Tabs */}
      <div className="border-b border-gray-300 mb-8">
        <div className="flex gap-8 overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-4 px-1 text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? "text-gray-900 border-b-2 border-gray-900"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Destinations Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-6 gap-y-6">
        {currentDestinations.map((destination, index) => (
          <a
            key={index}
            href={`#${destination.name.toLowerCase().replace(/\s+/g, '-')}`}
            className="group"
            onClick={(e) => {
              e.preventDefault();
              console.log(`Navigate to: ${destination.name}`);
            }}
          >
            <div className="text-sm font-semibold text-gray-900 group-hover:underline">
              {destination.name}
            </div>
            <div className="text-sm text-gray-600 mt-1">
              {destination.type}
            </div>
          </a>
        ))}
      </div>

      {/* Show More Button */}
      <div className="mt-8">
        <button
          onClick={() => console.log("Show more destinations")}
          className="text-sm font-semibold text-gray-900 hover:underline flex items-center gap-2 group"
        >
          Show more
          <svg
            className="w-4 h-4 group-hover:translate-y-0.5 transition-transform duration-200"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default FeaturedDestinations;
