import { useState } from "react";

const PropertyCard = ({ listing }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="group cursor-pointer">
      <div className="relative aspect-square rounded-xl overflow-hidden mb-3">
        <img
          src={listing.image}
          alt={listing.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsFavorite(!isFavorite);
          }}
          className="absolute top-3 right-3 p-2 hover:scale-110 transition-transform"
        >
          <svg
            className={`h-6 w-6 ${
              isFavorite ? "fill-rose-500 stroke-rose-500" : "fill-none stroke-white"
            } drop-shadow-lg`}
            viewBox="0 0 24 24"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>
      </div>

      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-900 truncate pr-2">
            {listing.location}
          </h3>
          <div className="flex items-center gap-1 flex-shrink-0">
            <svg
              className="h-4 w-4 text-gray-900"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-sm font-medium text-gray-900">
              {listing.rating}
            </span>
          </div>
        </div>

        <p className="text-sm text-gray-600 truncate">{listing.title}</p>
        
        <p className="text-sm text-gray-500">{listing.reviews} reviews</p>

        <div className="pt-1">
          <span className="font-semibold text-gray-900">${listing.price}</span>
          <span className="text-gray-600 text-sm"> night</span>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
