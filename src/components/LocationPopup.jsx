import { useState } from "react";

const LocationPopup = ({ location, setLocation }) => {
  const recentSearches = [
    { 
      location: "Istanbul", 
      dates: "Mar 12 – 13", 
      guests: "2 guests",
      image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=100&h=100&fit=crop"
    },
  ];

  const suggestedDestinations = [
    { 
      name: "Toronto, Canada", 
      tag: "Family friendly",
      image: "https://images.unsplash.com/photo-1517935706615-2717063c2225?w=100&h=100&fit=crop"
    },
    { 
      name: "Cape Town, South Africa", 
      tag: "Popular beach destination",
      image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=100&h=100&fit=crop"
    },
    { 
      name: "Accra, Ghana", 
      tag: "For a trip abroad",
      image: "https://images.unsplash.com/photo-1604434493453-275a8a6c2b5e?w=100&h=100&fit=crop"
    },
    { 
      name: "Paris, France", 
      tag: "Family friendly",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=100&h=100&fit=crop"
    },
    { 
      name: "New York", 
      tag: "For sights like Central Park",
      image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=100&h=100&fit=crop"
    },
    { 
      name: "London, United Kingdom", 
      tag: "Family friendly",
      image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=100&h=100&fit=crop"
    },
    { 
      name: "Vancouver, Canada", 
      tag: "For nature-lovers",
      image: "https://images.unsplash.com/photo-1559511260-66a654ae982a?w=100&h=100&fit=crop"
    },
    { 
      name: "Athens, Greece", 
      tag: "Family friendly",
      image: "https://images.unsplash.com/photo-1555993539-1732b0258235?w=100&h=100&fit=crop"
    },
    { 
      name: "Nairobi, Kenya", 
      tag: "For sights like Uhuru Park",
      image: "https://images.unsplash.com/photo-1611348524140-53c9a25263d6?w=100&h=100&fit=crop"
    },
    { 
      name: "Tbilisi, Georgia", 
      tag: "Family friendly",
      image: "https://images.unsplash.com/photo-1585856262797-5e5e4f9f4e5e?w=100&h=100&fit=crop"
    },
    { 
      name: "Pittsburgh, PA", 
      tag: "For sights like Heinz Field",
      image: "https://images.unsplash.com/photo-1609798742175-76e2e3c0e0e5?w=100&h=100&fit=crop"
    },
    { 
      name: "Downtown Montreal, Canada", 
      tag: "Family friendly",
      image: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=100&h=100&fit=crop"
    },
    { 
      name: "Bangkok, Thailand", 
      tag: "For its bustling nightlife",
      image: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=100&h=100&fit=crop"
    },
    { 
      name: "Ottawa, Canada", 
      tag: "Family friendly",
      image: "https://images.unsplash.com/photo-1560963689-8f3da0b2e5e5?w=100&h=100&fit=crop"
    },
    { 
      name: "Rome, Italy", 
      tag: "For sights like Trevi Fountain",
      image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=100&h=100&fit=crop"
    },
    { 
      name: "Jeddah, Saudi Arabia", 
      tag: "Family friendly",
      image: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=100&h=100&fit=crop"
    },
    { 
      name: "Vienna, Austria", 
      tag: "For its stunning architecture",
      image: "https://images.unsplash.com/photo-1516550893923-42d28e5677af?w=100&h=100&fit=crop"
    },
    { 
      name: "Beirut, Lebanon", 
      tag: "Popular beach destination",
      image: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=100&h=100&fit=crop"
    },
    { 
      name: "Bucharest, Romania", 
      tag: "For sights like Cismigiu Gardens",
      image: "https://images.unsplash.com/photo-1565022536102-b4e5e4c7c4e5?w=100&h=100&fit=crop"
    },
    { 
      name: "Niagara Falls, Canada", 
      tag: "Family friendly",
      image: "https://images.unsplash.com/photo-1489447068241-b3490214e879?w=100&h=100&fit=crop"
    },
  ];

  return (
    <div className="absolute top-full mt-3 left-0 bg-white rounded-3xl shadow-2xl p-6 z-50 animate-fadeIn max-h-[600px] overflow-y-auto w-[480px]">
      
      {/* Recent searches */}
      {recentSearches.length > 0 && (
        <div className="mb-8">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Recent searches</h3>
          <div className="space-y-3">
            {recentSearches.map((search, index) => (
              <button
                key={index}
                onClick={() => setLocation(search.location)}
                className="flex items-center w-full p-3 rounded-xl hover:bg-gray-50 transition-colors duration-200 group"
              >
                <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-gray-200">
                  <img 
                    src={search.image} 
                    alt={search.location}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="ml-4 flex-1 text-left">
                  <div className="text-sm font-semibold text-gray-900">{search.location}</div>
                  <div className="text-xs text-gray-500">{search.dates} · {search.guests}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Suggested destinations */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Suggested destinations</h3>
        <div className="space-y-3">
          {suggestedDestinations.map((dest, index) => (
            <button
              key={index}
              onClick={() => setLocation(dest.name)}
              className="flex items-center w-full p-3 rounded-xl hover:bg-gray-50 transition-colors duration-200 group text-left"
            >
              <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-gray-200">
                <img 
                  src={dest.image} 
                  alt={dest.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="ml-4 flex-1 min-w-0">
                <div className="text-sm font-semibold text-gray-900">{dest.name}</div>
                <div className="text-xs text-gray-500">{dest.tag}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LocationPopup;
