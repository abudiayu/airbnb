import { useNavigate } from "react-router-dom";
import PropertyCard from "./PropertyCard";

const HorizontalListings = ({ title, listings, collectionId, showSeeAll = true, modalType = "listing" }) => {
  const navigate = useNavigate();

  const handleNavigateToCollection = () => {
    if (collectionId) {
      navigate(`/collection/${collectionId}`);
    }
  };

  return (
    <div className="w-full py-8">
      {/* Outer Section - Full Width */}
      <div className="max-w-[2520px] mx-auto">
        {/* Section Title */}
        <div className="px-10 sm:px-12 lg:px-16 mb-6">
          <div 
            className="flex items-center gap-2 cursor-pointer hover:opacity-70 transition-opacity w-fit"
            onClick={handleNavigateToCollection}
          >
            <h2 className="text-2xl font-semibold text-gray-900">{title}</h2>
            <div className="p-1.5 bg-gray-200 rounded-full hover:bg-gray-300 transition-colors">
              <svg
                className="w-3 h-3 text-gray-900"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Centered Container with Equal Padding */}
        <div className="px-10 sm:px-12 lg:px-16">
          {/* Horizontal Scroll Row */}
          <div className="overflow-x-auto scrollbar-hide scroll-smooth snap-x snap-mandatory -mx-4">
            <div className="flex gap-4 px-2 pb-4">
              {/* Listing Cards */}
              {listings.slice(0, 12).map((listing) => (
                <div
                  key={listing.id}
                  className="flex-none flex-shrink-0 w-[130px] sm:w-[140px] md:w-[150px] lg:w-[180px] snap-start"
                >
                  <PropertyCard listing={listing} compact={false} modalType={modalType} />
                </div>
              ))}

              {/* See All Card */}
              {showSeeAll && (
                <div className="flex-none flex-shrink-0 w-[130px] sm:w-[140px] md:w-[150px] lg:w-[180px] snap-start">
                  <a
                    href="#see-all"
                    onClick={(e) => {
                      e.preventDefault();
                      console.log("Navigate to see all");
                    }}
                    className="group block"
                  >
                    <div className="aspect-square rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors duration-200 flex flex-col items-center justify-center p-3 cursor-pointer border border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-md">
                      {/* Stacked Images Preview */}
                      <div className="relative w-12 h-12 mb-2">
                        {/* Background cards */}
                        <div className="absolute w-9 h-9 rounded-md bg-white shadow-sm border border-gray-200 transform -rotate-6 top-0.5 left-0"></div>
                        <div className="absolute w-9 h-9 rounded-md bg-white shadow-sm border border-gray-200 transform rotate-6 top-0.5 right-0"></div>
                        {/* Front card with image icon */}
                        <div className="absolute w-9 h-9 rounded-md bg-gradient-to-br from-gray-100 to-gray-200 shadow-md border border-gray-300 flex items-center justify-center top-1.5 left-1/2 transform -translate-x-1/2">
                          <svg
                            className="w-4 h-4 text-gray-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                        </div>
                      </div>

                      {/* Text */}
                      <div className="text-center">
                        <p className="text-xs font-semibold text-gray-900 group-hover:underline">
                          Show all
                        </p>
                      </div>

                      {/* Arrow Icon */}
                      <svg
                        className="w-3 h-3 text-gray-600 mt-1.5 group-hover:translate-x-1 transition-transform duration-200"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.5}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </div>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HorizontalListings;
