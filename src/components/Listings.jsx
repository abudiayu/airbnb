import PropertyCard from "./PropertyCard";
import { listings } from "../data/listings";

const Listings = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {listings.map((listing) => (
          <PropertyCard key={listing.id} listing={listing} />
        ))}
      </div>

      {/* Load More */}
      <div className="flex justify-center mt-12">
        <button className="px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors font-medium">
          Show more
        </button>
      </div>
    </div>
  );
};

export default Listings;
