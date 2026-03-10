const FeaturedDestinations = () => {
  const destinations = [
    {
      id: 1,
      title: "Popular homes in Cape Town",
      description: "Explore top-rated homes in Cape Town"
    },
    {
      id: 2,
      title: "Featured hotels in Paris",
      description: "Handpicked boutique hotels in Paris"
    },
    {
      id: 3,
      title: "Available next month in London",
      description: "Book homes available next month in London"
    },
    {
      id: 4,
      title: "Stay in Rome",
      description: "Curated apartments and hotels in Rome"
    },
    {
      id: 5,
      title: "Available next month in Riyadh",
      description: "Top-rated stays coming next month"
    },
    {
      id: 6,
      title: "Homes in Madrid",
      description: "Unique homes in Madrid for your next trip"
    },
    {
      id: 7,
      title: "Available next month in Dubai",
      description: "Best stays for next month in Dubai"
    },
    {
      id: 8,
      title: "Places to stay in Barcelona",
      description: "Apartments, hotels, and more"
    },
    {
      id: 9,
      title: "Check out homes in Milan",
      description: "Trendy and stylish Milan stays"
    },
    {
      id: 10,
      title: "Stay in Budapest",
      description: "Cozy apartments in Budapest"
    }
  ];

  return (
    <div className="max-w-[2520px] mx-auto px-4 sm:px-6 lg:px-10 py-8 border-t border-gray-200">
      {/* Section Header */}
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">
        Inspiration for future getaways
      </h2>

      {/* Destinations Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-6">
        {destinations.map((destination) => (
          <a
            key={destination.id}
            href={`#${destination.title.toLowerCase().replace(/\s+/g, '-')}`}
            className="group flex items-start gap-3 transition-all duration-200"
            onClick={(e) => {
              e.preventDefault();
              console.log(`Navigate to: ${destination.title}`);
            }}
          >
            {/* Arrow Icon */}
            <svg
              className="w-4 h-4 text-gray-700 flex-shrink-0 mt-1 group-hover:translate-x-1 transition-transform duration-200"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>

            {/* Text Content */}
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-medium text-gray-900 group-hover:underline transition-all">
                {destination.title}
              </h3>
              <p className="text-sm text-gray-600 mt-0.5 line-clamp-1">
                {destination.description}
              </p>
            </div>
          </a>
        ))}
      </div>

      {/* Show All Link */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <button
          onClick={() => console.log("Show all destinations")}
          className="text-sm font-semibold text-gray-900 hover:underline flex items-center gap-2 group"
        >
          Show all destinations
          <svg
            className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default FeaturedDestinations;
