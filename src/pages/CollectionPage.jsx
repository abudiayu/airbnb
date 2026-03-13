import { useParams } from "react-router-dom";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PropertyCard from "../components/PropertyCard";
import ListingModal from "../components/ListingModal";
import { collections } from "../data/collections";

const CollectionPage = () => {
  const { collectionId } = useParams();
  const collection = collections.find(c => c.id === collectionId);
  const [selectedListing, setSelectedListing] = useState(null);

  // Map URLs for different cities
  const mapUrls = {
    "featured-hotels-paris": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d83998.94722687195!2d2.277019!3d48.8588897!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e1f06e2b411%3A0x40b82c3688c9460!2sParis%2C%20France!5e0!3m2!1sen!2s!4v1234567890",
    "popular-homes-paris": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d83998.94722687195!2d2.277019!3d48.8588897!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e1f06e2b411%3A0x40b82c3688c9460!2sParis%2C%20France!5e0!3m2!1sen!2s!4v1234567890",
    "london-listings": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d158857.72810846577!2d-0.24168!3d51.5287718!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8a00baf21de75%3A0x52963a5addd52a99!2sLondon%2C%20UK!5e0!3m2!1sen!2s!4v1234567890",
    "rome-listings": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d95387.03051534426!2d12.4823!3d41.9027835!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x132f6196f9928ebb%3A0xb90f770693656e38!2sRome%2C%20Italy!5e0!3m2!1sen!2s!4v1234567890",
    "dubai-listings": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d462560.6828594949!2d55.1713198!3d25.2048493!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43496ad9c645%3A0xbde66e5084295162!2sDubai%20-%20United%20Arab%20Emirates!5e0!3m2!1sen!2s!4v1234567890",
    "budapest-listings": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d172137.0841400943!2d19.040235!3d47.497912!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4741c334d1d4cfc9%3A0x400c4290c1e1160!2sBudapest%2C%20Hungary!5e0!3m2!1sen!2s!4v1234567890",
    "cape-town-listings": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d211846.35362797!2d18.4240553!3d-33.9248685!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1dcc500f8826eed7%3A0x687fe1fc2828aa87!2sCape%20Town%2C%20South%20Africa!5e0!3m2!1sen!2s!4v1234567890",
    "milan-listings": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d89544.64349827614!2d9.1859243!3d45.4642035!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4786c1493f1275e7%3A0x3cffcd13c6740e8d!2sMilan%2C%20Italy!5e0!3m2!1sen!2s!4v1234567890"
  };

  if (!collection) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Navbar />
        <div className="mt-20">
          <p className="text-xl">Collection not found: {collectionId}</p>
        </div>
      </div>
    );
  }

  const mapUrl = mapUrls[collectionId] || mapUrls["featured-hotels-paris"];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      
      <div className="mt-20 flex-1">
        {/* Main Content - Responsive Layout */}
        <div className="flex flex-col lg:flex-row min-h-[calc(100vh-80px)]">
          {/* Listings Grid (Full width on mobile, half on desktop) */}
          <div className="w-full lg:w-1/2 overflow-y-auto px-4 sm:px-6 lg:px-10 xl:px-16 py-6 lg:py-8 scrollbar-hide">
            <style jsx>{`
              .scrollbar-hide::-webkit-scrollbar {
                display: none;
              }
              .scrollbar-hide {
                -ms-overflow-style: none;
                scrollbar-width: none;
              }
            `}</style>
            <div className="max-w-[900px]">
              {/* Title */}
              <h1 className="text-xl sm:text-2xl font-semibold mb-2">{collection.title}</h1>
              <p className="text-gray-600 mb-6 sm:mb-8">{collection.listings.length} stays</p>

              {/* Listings Grid - 1 column on mobile, 2 on tablet+ */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-12">
                {collection.listings.map((listing) => (
                  <div key={listing.id} className="cursor-pointer" onClick={() => setSelectedListing(listing)}>
                    <div className="relative aspect-square rounded-xl overflow-hidden mb-3">
                      <img
                        src={listing.image}
                        alt={listing.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                      <button className="absolute top-3 right-3 p-2 hover:scale-110 transition-transform">
                        <svg className="w-6 h-6 sm:w-5 sm:h-5 fill-none stroke-white stroke-2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </button>
                      {listing.isSuperhost && (
                        <div className="absolute top-3 left-3 bg-white px-2 py-1 rounded-md text-xs font-semibold">
                          Guest favorite
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-1 mb-1">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-sm font-semibold">{listing.rating}</span>
                        <span className="text-sm text-gray-600">({listing.reviews})</span>
                      </div>
                      <h3 className="font-semibold text-sm sm:text-base mb-1 line-clamp-1">{listing.title}</h3>
                      <p className="text-sm text-gray-600 line-clamp-1">{listing.location}</p>
                      <p className="text-sm text-gray-600">{listing.date}</p>
                      <p className="mt-1">
                        <span className="font-semibold text-sm sm:text-base">${listing.price}</span>
                        <span className="text-sm text-gray-600"> night</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Map (Hidden on mobile, visible on desktop) */}
          <div className="hidden lg:block lg:w-1/2 sticky top-0 h-[calc(100vh-80px)] p-8">
            <iframe
              src={mapUrl}
              width="100%"
              height="100%"
              className="rounded-2xl"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        {/* Footer - Full Width Below Both Columns */}
        <Footer />
      </div>

      {/* Listing Detail Modal */}
      {selectedListing && (
        <ListingModal
          listing={selectedListing}
          isOpen={!!selectedListing}
          onClose={() => setSelectedListing(null)}
        />
      )}
    </div>
  );
};

export default CollectionPage;
