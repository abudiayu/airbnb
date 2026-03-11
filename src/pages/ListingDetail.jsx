import { useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ListingDetail = () => {
  const { id } = useParams();
  const [showAllPhotos, setShowAllPhotos] = useState(false);

  // Mock listing data - in real app, fetch based on id
  const listing = {
    id: id,
    title: "Luxury Apartment Downtown",
    location: "Downtown Dubai, Dubai",
    rating: 4.96,
    reviews: 267,
    images: [
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    ],
    host: {
      name: "Abdul Qadir",
      avatar: "https://i.pravatar.cc/150?img=12",
      isSuperhost: true,
      joinedDate: "Joined in 2020",
    },
    details: {
      guests: 4,
      bedrooms: 2,
      beds: 2,
      baths: 2,
    },
    price: 520,
    description: "Experience luxury living in the heart of Downtown Dubai. This stunning apartment offers breathtaking views of the Burj Khalifa and features modern amenities throughout. Perfect for families or business travelers seeking comfort and convenience.",
    amenities: [
      "Wifi",
      "Kitchen",
      "Free parking",
      "Air conditioning",
      "Washer",
      "Dryer",
      "TV",
      "Pool",
      "Gym",
      "Elevator",
      "Security cameras",
      "Smoke alarm",
    ],
    houseRules: [
      "Check-in: After 3:00 PM",
      "Checkout: 11:00 AM",
      "No smoking",
      "No pets",
      "No parties or events",
    ],
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="max-w-[1120px] mx-auto px-6 sm:px-10 lg:px-20 py-6">
        {/* Title */}
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">{listing.title}</h1>
        
        {/* Rating and Location */}
        <div className="flex items-center gap-4 mb-6">
          <div className="flex items-center gap-1">
            <svg className="w-4 h-4 text-gray-900" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="font-semibold">{listing.rating}</span>
            <span className="text-gray-600">·</span>
            <button className="underline font-semibold hover:text-gray-600">
              {listing.reviews} reviews
            </button>
          </div>
          <span className="text-gray-600">·</span>
          <button className="underline font-semibold hover:text-gray-600">{listing.location}</button>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-4 grid-rows-2 gap-2 rounded-xl overflow-hidden mb-8 h-[400px]">
          <div className="col-span-2 row-span-2 relative group cursor-pointer">
            <img
              src={listing.images[0]}
              alt="Main"
              className="w-full h-full object-cover group-hover:brightness-90 transition-all"
              onClick={() => setShowAllPhotos(true)}
            />
          </div>
          {listing.images.slice(1, 5).map((img, index) => (
            <div key={index} className="relative group cursor-pointer">
              <img
                src={img}
                alt={`Gallery ${index + 1}`}
                className="w-full h-full object-cover group-hover:brightness-90 transition-all"
                onClick={() => setShowAllPhotos(true)}
              />
            </div>
          ))}
          <button
            onClick={() => setShowAllPhotos(true)}
            className="absolute bottom-4 right-4 bg-white px-4 py-2 rounded-lg border border-gray-900 font-semibold text-sm hover:bg-gray-50 transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            Show all photos
          </button>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Left Column */}
          <div className="lg:col-span-2">
            {/* Host Info */}
            <div className="pb-8 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold mb-2">
                    Hosted by {listing.host.name}
                  </h2>
                  <div className="text-gray-600">
                    {listing.details.guests} guests · {listing.details.bedrooms} bedrooms · {listing.details.beds} beds · {listing.details.baths} baths
                  </div>
                </div>
                <img
                  src={listing.host.avatar}
                  alt={listing.host.name}
                  className="w-14 h-14 rounded-full"
                />
              </div>
            </div>

            {/* Features */}
            <div className="py-8 border-b border-gray-200 space-y-6">
              <div className="flex gap-4">
                <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <div>
                  <h3 className="font-semibold mb-1">Entire home</h3>
                  <p className="text-gray-600 text-sm">You'll have the apartment to yourself.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <div>
                  <h3 className="font-semibold mb-1">Enhanced Clean</h3>
                  <p className="text-gray-600 text-sm">This host committed to Airbnb's 5-step enhanced cleaning process.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                </svg>
                <div>
                  <h3 className="font-semibold mb-1">Self check-in</h3>
                  <p className="text-gray-600 text-sm">Check yourself in with the keypad.</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="py-8 border-b border-gray-200">
              <p className="text-gray-700 leading-relaxed">{listing.description}</p>
            </div>

            {/* Amenities */}
            <div className="py-8 border-b border-gray-200">
              <h2 className="text-xl font-semibold mb-6">What this place offers</h2>
              <div className="grid grid-cols-2 gap-4">
                {listing.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* House Rules */}
            <div className="py-8">
              <h2 className="text-xl font-semibold mb-6">Things to know</h2>
              <div className="space-y-2">
                {listing.houseRules.map((rule, index) => (
                  <div key={index} className="text-gray-700">{rule}</div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 border border-gray-300 rounded-xl p-6 shadow-xl">
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-2xl font-semibold">${listing.price}</span>
                <span className="text-gray-600">night</span>
              </div>

              <div className="border border-gray-300 rounded-lg mb-4">
                <div className="grid grid-cols-2 border-b border-gray-300">
                  <div className="p-3 border-r border-gray-300">
                    <div className="text-xs font-semibold uppercase">Check-in</div>
                    <div className="text-sm text-gray-600">Add date</div>
                  </div>
                  <div className="p-3">
                    <div className="text-xs font-semibold uppercase">Checkout</div>
                    <div className="text-sm text-gray-600">Add date</div>
                  </div>
                </div>
                <div className="p-3">
                  <div className="text-xs font-semibold uppercase">Guests</div>
                  <div className="text-sm text-gray-600">1 guest</div>
                </div>
              </div>

              <button className="w-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold py-3 rounded-lg hover:from-rose-600 hover:to-pink-600 transition-all mb-4">
                Check availability
              </button>

              <p className="text-center text-sm text-gray-600 mb-6">You won't be charged yet</p>

              <div className="space-y-3 pb-6 border-b border-gray-200">
                <div className="flex justify-between">
                  <span className="underline">${listing.price} x 5 nights</span>
                  <span>${listing.price * 5}</span>
                </div>
                <div className="flex justify-between">
                  <span className="underline">Cleaning fee</span>
                  <span>$50</span>
                </div>
                <div className="flex justify-between">
                  <span className="underline">Service fee</span>
                  <span>$365</span>
                </div>
              </div>

              <div className="flex justify-between font-semibold pt-6">
                <span>Total</span>
                <span>${listing.price * 5 + 50 + 365}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ListingDetail;
