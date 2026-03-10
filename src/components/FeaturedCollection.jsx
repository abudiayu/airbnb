import PropertyCard from "./PropertyCard";

const FeaturedCollection = ({ title, subtitle, listings, id }) => {
  return (
    <div className="max-w-[2520px] mx-auto px-4 sm:px-6 lg:px-10 py-6 bg-gray-50">
      {/* Section Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2 flex items-center gap-2">
            {title}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </h2>
          <p className="text-gray-600">{subtitle}</p>
        </div>
        <button
          onClick={() => console.log(`View all ${title}`)}
          className="hidden md:flex items-center gap-2 text-sm font-semibold text-gray-900 hover:underline group"
        >
          Show all
          <svg
            className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Grid Layout - 6 items in one row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-4 gap-y-6">
        {listings.slice(0, 6).map((listing) => (
          <div
            key={listing.id}
            onClick={() => console.log(`Navigate to listing ${listing.id}`)}
            className="animate-fadeIn"
          >
            <PropertyCard listing={listing} compact={true} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedCollection;
