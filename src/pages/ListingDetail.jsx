// src/pages/ListingDetail.jsx
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ListingDetail = () => {
  const { id } = useParams();

  const listing = {
    id: id,
    title: "Historic Hotel Saint-Germain",
    location: "Paris, France",
    rating: 4.96,
    reviews: 267,
    images: [
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80", // Large
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    ],
    host: {
      name: "Abdul Qadir",
      avatar: "https://i.pravatar.cc/150?img=12",
      isSuperhost: true,
    },
    details: { guests: 4, bedrooms: 2, beds: 2, baths: 2 },
    price: 310,
    description:
      "Experience luxury living in the heart of Paris. This stunning hotel offers breathtaking views and modern amenities throughout.",
    amenities: [
      "Wifi", "Kitchen", "Free parking", "Air conditioning",
      "Washer", "Dryer", "TV", "Pool", "Gym", "Elevator",
      "Security cameras", "Smoke alarm",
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
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />

      {/* ── Title + Rating + Location ── */}
      <div className="max-w-[1120px] mx-auto px-6 sm:px-10 lg:px-20 py-6">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">{listing.title}</h1>

        <div className="flex items-center gap-4 mb-6">
          <div className="flex items-center gap-1">
            <svg className="w-4 h-4 text-gray-900" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="font-semibold">{listing.rating}</span>
            <span className="text-gray-600">·</span>
            <button className="underline font-semibold hover:text-gray-600">{listing.reviews} reviews</button>
          </div>
          <span className="text-gray-600">·</span>
          <button className="underline font-semibold hover:text-gray-600">{listing.location}</button>
        </div>

        {/* ── Airbnb-style Photo Grid ── */}
        <div className="relative flex flex-col md:flex-row gap-2 rounded-xl overflow-hidden mb-10 h-auto md:h-[420px]">
          {/* Large image — left ~55% */}
          <div className="w-full md:w-[55%] h-[280px] md:h-full flex-shrink-0 overflow-hidden">
            <img
              src={listing.images[0]}
              alt="Main"
              className="w-full h-full object-cover hover:brightness-95 transition-all cursor-pointer"
            />
          </div>
          {/* 2×2 grid — right ~45% */}
          <div className="w-full md:w-[45%] grid grid-cols-2 grid-rows-2 gap-2 h-[280px] md:h-full">
            {listing.images.slice(1, 5).map((img, i) => (
              <div key={i} className="overflow-hidden">
                <img
                  src={img}
                  alt={`Gallery ${i + 1}`}
                  className="w-full h-full object-cover hover:brightness-95 transition-all cursor-pointer"
                />
              </div>
            ))}
          </div>
          {/* Show all photos button */}
          <button className="absolute bottom-4 right-4 bg-white px-4 py-2 rounded-lg border border-gray-300 text-sm font-semibold hover:bg-gray-50 transition-colors flex items-center gap-2 shadow-sm">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            Show all photos
          </button>
        </div>
      </div>

      {/* ── 💎 Rare find booking card — above map ── */}
      <div className="max-w-[1120px] mx-auto px-6 sm:px-10 lg:px-20 py-6">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg">💎</span>
          <div>
            <p className="text-sm font-semibold text-gray-900">Rare find!</p>
            <p className="text-xs text-gray-500">This place is usually booked.</p>
          </div>
        </div>
        <div className="border border-gray-300 rounded-xl p-4 shadow-sm w-72">
          <div className="flex items-baseline gap-1 mb-3">
            <span className="text-lg font-semibold">${listing.price}</span>
            <span className="text-gray-500 text-xs">for 2 nights</span>
          </div>
          <div className="border border-gray-300 rounded-lg mb-3 text-xs">
            <div className="grid grid-cols-2 border-b border-gray-300">
              <div className="p-2 border-r border-gray-300">
                <div className="font-semibold uppercase tracking-wide text-[10px]">Check-in</div>
                <div className="text-gray-700">3/13/2026</div>
              </div>
              <div className="p-2">
                <div className="font-semibold uppercase tracking-wide text-[10px]">Checkout</div>
                <div className="text-gray-700">3/15/2026</div>
              </div>
            </div>
            <div className="p-2">
              <div className="font-semibold uppercase tracking-wide text-[10px]">Guests</div>
              <div className="text-gray-700">1 guest</div>
            </div>
          </div>
          <button className="w-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold py-2 rounded-lg text-sm hover:from-rose-600 hover:to-pink-600 transition-all mb-1">
            Reserve
          </button>
          <p className="text-center text-[10px] text-gray-500 mb-3">You won't be charged yet</p>
          <div className="space-y-1.5 pb-3 border-b border-gray-200 text-xs">
            <div className="flex justify-between">
              <span className="underline">${listing.price} x 2 nights</span>
              <span>${listing.price * 2}</span>
            </div>
            <div className="flex justify-between">
              <span className="underline">Cleaning fee</span><span>$50</span>
            </div>
            <div className="flex justify-between">
              <span className="underline">Service fee</span><span>$146</span>
            </div>
          </div>
          <div className="flex justify-between font-semibold pt-3 text-xs">
            <span>Total</span>
            <span>${listing.price * 2 + 50 + 146}</span>
          </div>
          <button className="mt-3 text-[10px] text-gray-500 underline hover:text-gray-700 w-full text-left">
            Report this listing
          </button>
        </div>
      </div>

      {/* ── Map — Airbnb style: contained with margins + border radius ── */}
      <div className="max-w-[1120px] mx-auto px-6 sm:px-10 lg:px-20 pb-10">
        <div className="rounded-2xl overflow-hidden border border-gray-200">
          <iframe
            title="Location map"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(listing.location)}&output=embed`}
            width="100%"
            style={{ border: 0, display: "block", height: "480px" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      {/* ── Host + Description + Amenities + Reviews + House Rules + Location ── */}
      <div className="max-w-[1120px] mx-auto px-6 sm:px-10 lg:px-20 py-10">
        {/* Host */}
        <div className="pb-8 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold mb-1">Hosted by {listing.host.name}</h2>
            <p className="text-gray-600 text-sm">
              {listing.details.guests} guests · {listing.details.bedrooms} bedrooms · {listing.details.beds} beds · {listing.details.baths} baths
            </p>
          </div>
          <img src={listing.host.avatar} alt={listing.host.name} className="w-14 h-14 rounded-full" />
        </div>

        {/* Description */}
        <div className="py-8 border-b border-gray-200">
          <p className="text-gray-700 leading-relaxed">{listing.description}</p>
        </div>

        {/* Amenities */}
        <div className="py-8 border-b border-gray-200">
          <h2 className="text-xl font-semibold mb-6">What this place offers</h2>
          <div className="grid grid-cols-2 gap-4">
            {listing.amenities.map((amenity, i) => (
              <div key={i} className="flex items-center gap-3">
                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-sm">{amenity}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div className="py-8 border-b border-gray-200">
          <h2 className="text-xl font-semibold mb-4">
            <span className="inline-flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              {listing.rating} · {listing.reviews} reviews
            </span>
          </h2>
          <p className="text-gray-500 text-sm">Reviews are shown here.</p>
        </div>

        {/* House Rules */}
        <div className="py-8 border-b border-gray-200">
          <h2 className="text-xl font-semibold mb-6">Things to know</h2>
          <div className="space-y-2">
            {listing.houseRules.map((rule, i) => (
              <div key={i} className="text-gray-700 text-sm">{rule}</div>
            ))}
          </div>
        </div>

        {/* Location */}
        <div className="py-8">
          <h2 className="text-xl font-semibold mb-1">Location</h2>
          <p className="text-gray-600 text-sm">{listing.location}</p>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ListingDetail;