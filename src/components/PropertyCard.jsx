import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ListingModal from "./ListingModal";
import ExperienceModal from "./ExperienceModal";
import ServiceModal from "./ServiceModal";

const PropertyCard = ({ listing, compact = false, modalType = "listing" }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const images = listing.images || [listing.image];

  const handlePrevImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <>
      <div className="group cursor-pointer" onClick={() => {
        if (modalType === "experience") navigate(`/experiences/${listing.id}`);
        else setIsModalOpen(true);
      }}>
      {/* Image Container */}
      <div className={`relative rounded-xl overflow-hidden mb-3 bg-gray-100 ${
        compact ? "aspect-[4/3]" : "aspect-square"
      }`}>
        <img
          src={images[currentImageIndex]}
          alt={listing.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Guest Favorite Badge */}
        {listing.isSuperhost && (
          <div className="absolute top-3 left-3 bg-white px-2.5 py-1 rounded-full shadow-md">
            <span className="text-xs font-semibold text-gray-900">Guest favorite</span>
          </div>
        )}

        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsFavorite(!isFavorite);
          }}
          className={`absolute ${compact ? "top-2 right-2" : "top-3 right-3"} p-2 hover:scale-110 transition-transform`}
          aria-label="Add to favorites"
        >
          <svg
            className={`${compact ? "h-5 w-5" : "h-6 w-6"} ${
              isFavorite ? "fill-rose-500 stroke-rose-500" : "fill-black/50 stroke-white"
            } drop-shadow-lg transition-colors`}
            viewBox="0 0 24 24"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>

        {/* Image Navigation Arrows - Only show if not compact and has multiple images */}
        {!compact && images.length > 1 && (
          <>
            <button
              onClick={handlePrevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center hover:bg-white hover:scale-110"
              aria-label="Previous image"
            >
              <svg className="w-4 h-4 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={handleNextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center hover:bg-white hover:scale-110"
              aria-label="Next image"
            >
              <svg className="w-4 h-4 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Image Dots Indicator */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
              {images.map((_, index) => (
                <div
                  key={index}
                  className={`w-1.5 h-1.5 rounded-full transition-colors ${
                    index === currentImageIndex ? "bg-white" : "bg-white/60"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Card Content */}
      <div className={compact ? "space-y-0.5" : "space-y-1"}>
        <div className="flex items-start justify-between gap-2">
          <h3 className={`font-semibold text-gray-900 truncate flex-1 ${compact ? "text-sm" : ""}`}>
            {listing.location}
          </h3>
          <div className="flex items-center gap-1 flex-shrink-0">
            <svg
              className={`text-gray-900 ${compact ? "h-3 w-3" : "h-3.5 w-3.5"}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className={`font-medium text-gray-900 ${compact ? "text-xs" : "text-sm"}`}>
              {listing.rating}
            </span>
          </div>
        </div>

        <p className={`text-gray-600 truncate ${compact ? "text-xs" : "text-sm"}`}>{listing.title}</p>
        
        <p className={`text-gray-500 ${compact ? "text-xs" : "text-sm"}`}>{listing.date || "Available now"}</p>

        <div className={compact ? "pt-0.5" : "pt-1"}>
          <span className={`font-semibold text-gray-900 ${compact ? "text-sm" : ""}`}>${listing.price}</span>
          <span className={`text-gray-600 ${compact ? "text-xs" : "text-sm"}`}> night</span>
        </div>
      </div>
    </div>

    {modalType === "experience"
      ? <ExperienceModal experience={listing} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      : modalType === "service"
      ? <ServiceModal listing={listing} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      : <ListingModal listing={listing} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    }
    </>
  );
};

export default PropertyCard;
