import { useState } from "react";
import Navbar from "./Navbar";
import ExperienceBookingPopup from "./ExperienceBookingPopup";

const STAR = (
  <svg className="w-4 h-4 text-gray-900 inline" fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const REVIEWS = [
  {
    name: "Sarah M.",
    location: "New York, USA",
    date: "February 2026",
    avatar: "https://i.pravatar.cc/150?img=5",
    comment:
      "An absolutely incredible experience. Kenda's passion for Clyfford Still's work is infectious. We got to see parts of the museum most visitors never access. Highly recommend to anyone who loves art or wants to understand abstract expressionism.",
  },
  {
    name: "James L.",
    location: "London, UK",
    date: "January 2026",
    avatar: "https://i.pravatar.cc/150?img=12",
    comment:
      "Kenda is a wonderful host and educator. The behind-the-scenes access was truly special. I left with a completely new appreciation for Still's work and modern art in general.",
  },
  {
    name: "Amara K.",
    location: "Toronto, Canada",
    date: "December 2025",
    avatar: "https://i.pravatar.cc/150?img=25",
    comment:
      "One of the best experiences I've had on Airbnb. The museum is stunning and Kenda made it come alive. The small group size made it feel very personal.",
  },
];

const WHAT_YOULL_DO = [
  {
    title: "Discover Clyfford Still",
    desc: "Dive into the abstract work of the most famous painter you've never heard of.",
  },
  {
    title: "Explore the show",
    desc: "Experience Still's range of work and the massive, vibrant paintings on view in the current exhibition.",
  },
  {
    title: "Exclusive access to the collection",
    desc: "Dive into the behind-the-scenes spaces with arts professionals at the Clyfford Still Museum. This experience is hosted in English.",
  },
];

const ReviewCard = ({ review }) => {
  const [expanded, setExpanded] = useState(false);
  const isLong = review.comment.length > 140;
  return (
    <div className="py-6 border-b border-gray-100 last:border-0">
      <div className="flex items-center gap-3 mb-3">
        <img src={review.avatar} alt={review.name} className="w-10 h-10 rounded-full object-cover" />
        <div>
          <p className="font-semibold text-sm text-gray-900">{review.name}</p>
          <p className="text-xs text-gray-500">{review.location} · {review.date}</p>
        </div>
      </div>
      <div className="flex gap-0.5 mb-2">{[...Array(5)].map((_, i) => <span key={i}>{STAR}</span>)}</div>
      <p className="text-sm text-gray-700 leading-relaxed">
        {isLong && !expanded ? review.comment.slice(0, 140) + "…" : review.comment}
      </p>
      {isLong && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-sm font-semibold underline mt-1 hover:text-gray-600 transition-colors"
        >
          {expanded ? "Show less" : "Show more"}
        </button>
      )}
    </div>
  );
};

const ExperienceModal = ({ listing, isOpen, onClose }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  if (!isOpen || !listing) return null;

  const images = listing.images || [listing.image];
  const gallery = [0, 1, 2, 3].map((i) => images[i] || images[images.length - 1]);
  const hostName = listing.host ? listing.host.replace("Hosted by ", "") : "Kenda";

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-y-auto scroll-smooth">
      <Navbar />

      {/* Close button */}
      <button
        onClick={onClose}
        className="fixed top-36 left-4 z-[60] p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors"
        aria-label="Close"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <div className="max-w-[1120px] mx-auto px-6 sm:px-10 lg:px-20 py-10">

        {/* ── Two-column layout ── */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">

          {/* ══ LEFT COLUMN ══ */}
          <div className="w-full lg:w-[55%] flex flex-col gap-10">

            {/* 1. Image gallery */}
            <div className="flex flex-col gap-3">
              <div className="rounded-2xl overflow-hidden shadow-md group cursor-pointer">
                <img
                  src={gallery[0]}
                  alt={listing.title}
                  className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                {gallery.slice(1, 4).map((img, i) => (
                  <div key={i} className="rounded-xl overflow-hidden shadow-sm group cursor-pointer">
                    <img
                      src={img}
                      alt={`${listing.title} ${i + 2}`}
                      className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* 2. What you'll do */}
            <div className="border-t border-gray-200 pt-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">What you'll do</h2>
              <div className="space-y-5">
                {WHAT_YOULL_DO.map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 text-sm font-semibold text-gray-700">
                      {i + 1}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm mb-0.5">{item.title}</p>
                      <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Reviews */}
            <div className="border-t border-gray-200 pt-8">
              <div className="flex items-center gap-2 mb-6">
                {STAR}
                <span className="text-lg font-semibold text-gray-900">
                  {listing.rating} · {listing.reviews} reviews
                </span>
              </div>
              <div>
                {REVIEWS.map((r, i) => <ReviewCard key={i} review={r} />)}
              </div>
            </div>

            {/* 4. Meeting location + map */}
            <div className="border-t border-gray-200 pt-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Where we'll meet</h2>
              <p className="text-sm text-gray-600 mb-4">
                Clyfford Still Museum, 1250 Bannock St, Denver, Colorado 80204
              </p>
              <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-200">
                <iframe
                  title="Meeting location map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3068.5!2d-104.9903!3d39.7392!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x876c78c3b9b1b1b1%3A0x1!2sClyfford+Still+Museum%2C+Denver%2C+CO!5e0!3m2!1sen!2sus!4v1"
                  width="100%"
                  height="280"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">Exact meeting point details shared after booking.</p>
            </div>

            {/* 5. Host info */}
            <div className="border-t border-gray-200 pt-8 pb-4">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">About your host</h2>
              <div className="flex items-start gap-5 mb-6">
                <img
                  src="https://i.pravatar.cc/150?img=47"
                  alt={hostName}
                  className="w-16 h-16 rounded-full object-cover flex-shrink-0 shadow-sm"
                />
                <div>
                  <p className="font-semibold text-gray-900">{hostName}</p>
                  <p className="text-sm text-gray-600 mt-1">I am an art educator!</p>
                  <div className="flex items-center gap-1 mt-2 text-sm text-gray-500">
                    {STAR}
                    <span className="font-medium text-gray-700">{listing.rating}</span>
                    <span>·</span>
                    <span>{listing.reviews} reviews</span>
                  </div>
                </div>
              </div>
              <button className="border border-gray-900 text-gray-900 font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-gray-50 transition-colors mb-5">
                Message {hostName}
              </button>
              <div className="flex items-start gap-3 bg-gray-50 rounded-xl p-4 text-sm text-gray-600">
                <svg className="w-5 h-5 text-gray-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span>To protect your payment, never transfer money or communicate outside of the Airbnb website or app.</span>
              </div>
            </div>

          </div>

          {/* ══ RIGHT COLUMN — sticky info panel ══ */}
          <div className="w-full lg:w-[45%] lg:sticky lg:top-28 flex flex-col gap-0">

            {/* Title */}
            <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-3 leading-snug">
              {listing.title}
            </h1>

            {/* Duration */}
            {listing.date && (
              <p className="text-sm text-gray-500 mb-3">{listing.date}</p>
            )}

            {/* Description */}
            <p className="text-gray-600 text-sm leading-relaxed mb-5">
              {listing.description ||
                "Immerse yourself in an unforgettable experience hosted by a passionate local expert."}
            </p>

            {/* Rating + location row */}
            <div className="flex flex-wrap items-center gap-1.5 text-sm text-gray-700 mb-5">
              {STAR}
              <span className="font-semibold">{listing.rating}</span>
              <span className="text-gray-400">·</span>
              <span>{listing.reviews} reviews</span>
              <span className="text-gray-400">·</span>
              <span>{listing.location}</span>
              {listing.category && (
                <>
                  <span className="text-gray-400">·</span>
                  <span>{listing.category}</span>
                </>
              )}
            </div>

            {/* Share / Save */}
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-200">
              <button className="flex items-center gap-1.5 text-sm text-gray-700 hover:text-gray-900 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
                Share
              </button>
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className="flex items-center gap-1.5 text-sm text-gray-700 hover:text-gray-900 transition-colors"
              >
                <svg
                  className={`w-4 h-4 transition-colors ${isFavorite ? "fill-rose-500 stroke-rose-500" : "fill-none stroke-current"}`}
                  viewBox="0 0 24 24" strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                Save
              </button>
            </div>

            {/* Highlights */}
            <div className="space-y-5 mb-6 pb-6 border-b border-gray-200">
              {/* Host */}
              <div className="flex items-start gap-4">
                <img src="https://i.pravatar.cc/150?img=47" alt={hostName} className="w-11 h-11 rounded-full flex-shrink-0 object-cover" />
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{listing.host || `Hosted by ${hostName}`}</p>
                  <p className="text-sm text-gray-500">I am an art educator!</p>
                </div>
              </div>

              {/* Airbnb Original */}
              <div className="flex items-start gap-4">
                <span className="text-xl flex-shrink-0 mt-0.5">🪶</span>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">Airbnb Original</p>
                  <p className="text-sm text-gray-500">
                    This museum tour was designed by {hostName} exclusively for Airbnb.
                  </p>
                </div>
              </div>

              {/* Museum address */}
              <div className="flex items-start gap-4">
                <svg className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">Clyfford Still Museum, Civic Center</p>
                  <p className="text-sm text-gray-500">Denver, Colorado 80204</p>
                </div>
              </div>

              {/* Featured */}
              <div className="flex items-start gap-4">
                <svg className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">Featured in The New York Times</p>
                  <p className="text-sm text-gray-500">Clyfford Still Museum profiled in 2024.</p>
                </div>
              </div>
            </div>

            {/* What's included */}
            {listing.included && listing.included.length > 0 && (
              <div className="mb-6 pb-6 border-b border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-3 text-sm">What's included</h3>
                <ul className="space-y-1.5">
                  {listing.included.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                      <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Booking card */}
            <div className="border border-gray-200 rounded-2xl p-6 shadow-lg">
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-base text-gray-700">From</span>
                <span className="text-2xl font-bold text-rose-500 ml-1">${listing.price}</span>
                <span className="text-gray-500 text-sm">/ person</span>
              </div>
              <p className="text-sm text-rose-500 font-medium mb-5">Free cancellation</p>
              <button
                onClick={() => setIsBookingOpen(true)}
                className="w-full bg-rose-500 hover:bg-rose-600 text-white font-semibold py-3 rounded-xl transition-colors text-sm"
              >
                Show dates
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Booking popup */}
      <ExperienceBookingPopup
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        price={listing.price}
      />

      {/* Airbnb Originals footer */}
      <div className="bg-[#f0ede8] py-16 px-6 text-center mt-12">
        <div className="max-w-sm mx-auto">
          <div className="text-6xl mb-6">🪶</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Airbnb Originals are<br />designed for Airbnb
          </h2>
          <p className="text-sm text-gray-700 mb-4">
            Airbnb Originals are vetted for quality and hosted by the world's most interesting people.{" "}
            <a href="#" className="underline font-medium hover:text-gray-900">Learn more</a>
          </p>
        </div>
        <p className="text-sm text-gray-600 mt-6">
          See an issue?{" "}
          <a href="#" className="underline font-medium hover:text-gray-900">Report this listing</a>
        </p>
      </div>
    </div>
  );
};

export default ExperienceModal;
