import { useState } from "react";
import LoginModal from "./LoginModal";

const SESSIONS = [
  {
    id: 1,
    name: "Pizza class",
    price: 68,
    minBooking: 117,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80",
    description: "Learn to prepare traditional sourdough pizzas, served with appetizers and dessert. The pizza oven is provided in this offering.",
  },
  {
    id: 2,
    name: "Taco omakase",
    price: 107,
    minBooking: 196,
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=80",
    description: "Dine on a 7-course omakase-style tasting menu featuring handmade tortillas. Tacos are prepared using traditional and modern techniques. This offering includes dessert.",
  },
  {
    id: 3,
    name: "Fresh Pasta Class",
    price: 112,
    minBooking: 196,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80",
    description: "Learn to make your own fresh pasta and sauces with snacks and dessert included.",
  },
  {
    id: 4,
    name: "Fine dining tasting",
    price: 179,
    minBooking: 335,
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80",
    description: "Feast on a 7-course Mexican fusion tasting menu prepared using traditional and modern techniques. This seasonal menu features fresh, local produce.",
  },
];

const REVIEWS = [
  { name: "S", location: "Toronto, Canada", date: "February 2026", years: 3, text: "Of all the amazing memories of our time in CDMX, this remains one of the highlights. Erick's culinary knowledge, his passion for cooking and his commitment to fresh, seasonal produce along with his genuine desire to engage with guests made this a fun and memorable experience. Highly recommend!" },
  { name: "Bernice", location: "Chicago, IL", date: "February 2026", years: 5, text: "Amazing memorable experience! Erick does not brag enough. He was on *Master Chef!!* And he came early to set up, ran a very fun pizza-making class and helped clean up afterward. We loved it! Highly recommend!" },
  { name: "Elizabeth", location: "Austin, TX", date: "January 2026", years: 4, text: "Eric is not only a spectacular chef, he loves his craft and it's inspiring to watch someone do what they love. Highly recommend this unique and DELICIOUS experience!" },
  { name: "Sofia", location: "Austin, TX", date: "December 2025", years: 2, text: "We had an exceptional experience with Erick as our private chef and guide to traditional Mexican cuisine in our place in Mexico City. From the very beginning, his communication was clear, thoughtful, and highly collaborative. He tailored the menu beautifully to our group, honored traditional flavors, and offered meaningful customizations that made the experience feel both authentic and personal." },
  { name: "Mark", location: "Alexandria, VA", date: "December 2025", years: 6, text: "Our Chef was wonderful and gave us the background on each Course he served us even back to his Grandma's recipes. We give him our highest recommendations. Thank you, Mark" },
  { name: "Kate", location: "Washington, DC", date: "December 2025", years: 3, text: "Omakase was varied by regional influence, and flavors. Everything was delicious, and chef explained the thought and history behind each ingredient." },
];

const SPECIALTIES = [
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
  "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400&q=80",
  "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=80",
];

const StarIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const ServiceModal = ({ listing, isOpen, onClose }) => {
  const [showLogin, setShowLogin] = useState(false);
  const [showDates, setShowDates] = useState(false);
  const [sessionPopup, setSessionPopup] = useState(null); // selected session for popup

  if (!isOpen || !listing) return null;

  const sessions = listing.sessions || SESSIONS;
  const reviews = listing.reviews_list || REVIEWS;
  const hostName = listing.hostName || "Erick Ivan";
  const hostTitle = listing.hostTitle || "Chef in Mexico City";
  const hostBio = listing.hostBio || "I've worked with renowned chefs and prepared creative dining for high-profile clients.";
  const hostImage = listing.hostImage || `https://i.pravatar.cc/150?u=${listing.id}`;
  const rating = listing.rating ?? 5.0;
  const reviewCount = listing.reviews ?? 11;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-[80] overflow-y-auto"
        onClick={onClose}
      >
        <div
          className="min-h-screen bg-white"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <div className="sticky top-0 z-10 bg-white border-b border-gray-200 px-6 py-3 flex items-center gap-4">
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="flex gap-6 text-sm font-medium text-gray-600">
              <a href="#overview" className="hover:text-gray-900">Overview</a>
              <a href="#sessions" className="hover:text-gray-900">Sessions</a>
              <a href="#reviews" className="hover:text-gray-900">Reviews</a>
              <a href="#host" className="hover:text-gray-900">Host</a>
            </div>
          </div>

          {/* Main layout */}
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col lg:flex-row gap-12">

              {/* LEFT COLUMN — sticky */}
              <div className="lg:w-[380px] flex-shrink-0">
                <div className="lg:sticky lg:top-20">
                  {/* Hero image with host avatar overlapping bottom */}
                  <div className="relative rounded-3xl overflow-visible">
                    <div className="rounded-3xl overflow-hidden aspect-[4/3]">
                      <img
                        src={listing.image}
                        alt={listing.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {/* Avatar overlapping bottom center */}
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 z-10">
                      <img
                        src={hostImage}
                        alt={hostName}
                        className="w-16 h-16 rounded-full border-4 border-white object-cover shadow-lg"
                      />
                    </div>
                  </div>

                  {/* Title block */}
                  <div className="mt-12 text-center px-4">
                    <h1 className="text-2xl font-bold text-gray-900 leading-tight">{listing.title}</h1>
                    <p className="text-sm text-gray-500 mt-3 leading-relaxed">{hostBio}</p>
                  </div>

                  {/* Rating row */}
                  <div className="flex items-center justify-center gap-2 mt-3 text-sm text-gray-700 flex-wrap">
                    <span className="flex items-center gap-1">
                      <StarIcon className="w-3.5 h-3.5 text-gray-900" />
                      <span className="font-semibold text-gray-900">{rating}</span>
                    </span>
                    <span>· {reviewCount} reviews</span>
                    <span>· {hostTitle}</span>
                  </div>
                  <p className="text-sm text-gray-500 text-center mt-1">Provided at your home</p>

                  {/* Action row */}
                  <div className="flex items-center justify-center gap-8 mt-5 text-gray-500">
                    <button className="flex flex-col items-center gap-1 hover:text-gray-900 text-xs transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                      </svg>
                      Share
                    </button>
                    <button className="flex flex-col items-center gap-1 hover:text-gray-900 text-xs transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                      Save
                    </button>
                  </div>

                  {/* Booking card */}
                  <div className="mt-5 border border-gray-200 rounded-2xl p-4 shadow-sm">
                    <p className="text-sm text-gray-700">
                      From <span className="font-semibold text-gray-900">${sessions[0]?.price} / guest</span>
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Minimum ${sessions[0]?.minBooking} to book
                    </p>
                    <p className="text-xs text-rose-500 font-medium mt-1">Free cancellation</p>
                    <button
                      onClick={() => setShowDates(!showDates)}
                      className="mt-3 w-full bg-rose-500 hover:bg-rose-600 text-white font-semibold py-3 rounded-xl transition-colors text-sm"
                    >
                      Show dates
                    </button>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN */}
              <div className="flex-1 min-w-0 space-y-10" id="overview">

                {/* Sessions */}
                <div id="sessions" className="border-t border-gray-100 pt-8">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm text-gray-500">
                      From <span className="font-semibold text-gray-900">${sessions[0]?.price} / guest</span>
                    </p>
                    <span className="text-xs text-green-700 font-medium">Free cancellation</span>
                  </div>
                  <button className="text-sm font-semibold underline text-gray-900 mb-6">Show dates</button>

                  <div className="space-y-5">
                    {sessions.map((s) => (
                      <div key={s.id} className="flex gap-4 items-start">
                        <img
                          src={s.image}
                          alt={s.name}
                          className="w-28 h-20 rounded-xl object-cover flex-shrink-0 cursor-pointer hover:opacity-90 transition-opacity"
                          onClick={() => setSessionPopup(s)}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-gray-900 text-sm">{s.name}</p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            ${s.price} / guest · Minimum ${s.minBooking} to book
                          </p>
                          <p className="text-sm text-gray-600 mt-1 leading-relaxed">{s.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <p className="text-sm text-gray-500 mt-5">
                    You can message {hostName} to customize or make changes.
                  </p>
                </div>

                {/* Reviews */}
                <div id="reviews" className="border-t border-gray-100 pt-8">
                  <div className="flex items-center gap-2 mb-6">
                    <StarIcon className="w-5 h-5 text-gray-900" />
                    <span className="text-xl font-semibold text-gray-900">{rating} · {reviewCount} reviews</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {reviews.map((r, i) => (
                      <div key={i} className="space-y-2">
                        <div className="flex items-center gap-3">
                          <img
                            src={`https://i.pravatar.cc/40?u=${r.name}${i}`}
                            alt={r.name}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                          <div>
                            <p className="text-sm font-semibold text-gray-900">{r.name}</p>
                            <p className="text-xs text-gray-500">{r.location}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, j) => (
                            <StarIcon key={j} className="w-3 h-3 text-gray-900" />
                          ))}
                          <span className="text-xs text-gray-500 ml-1">· {r.date}</span>
                        </div>
                        <p className="text-sm text-gray-700 leading-relaxed line-clamp-4">{r.text}</p>
                        <button className="text-sm font-semibold underline text-gray-900">Show more</button>
                      </div>
                    ))}
                  </div>
                  <button className="mt-6 border border-gray-900 text-gray-900 font-semibold px-5 py-2.5 rounded-xl hover:bg-gray-50 transition-colors text-sm">
                    Show all reviews
                  </button>
                  <p className="text-xs text-gray-400 mt-2 underline cursor-pointer">Learn how reviews work</p>
                </div>

                {/* My qualifications */}
                <div id="host" className="border-t border-gray-100 pt-8">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">My qualifications</h2>
                  <div className="flex flex-col sm:flex-row gap-6">
                    {/* Host card */}
                    <div className="border border-gray-200 rounded-2xl p-6 flex flex-col items-center gap-2 w-full sm:w-48 flex-shrink-0">
                      <img src={hostImage} alt={hostName} className="w-20 h-20 rounded-full object-cover" />
                      <p className="font-semibold text-gray-900 text-center">{hostName}</p>
                      <p className="text-xs text-gray-500 text-center">Chef</p>
                    </div>
                    {/* Qualifications list */}
                    <div className="flex-1 space-y-4">
                      <div className="flex items-start gap-3">
                        <span className="text-xl mt-0.5">🍳</span>
                        <div>
                          <p className="font-semibold text-sm text-gray-900">8 years of experience</p>
                          <p className="text-sm text-gray-600">I started in Mexico and learned from masters such as Benito Molina and Gordon Ramsay.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="text-xl mt-0.5">⭐</span>
                        <div>
                          <p className="font-semibold text-sm text-gray-900">Business owner</p>
                          <p className="text-sm text-gray-600">I am currently the owner of a creative fine dining business.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="text-xl mt-0.5">🎓</span>
                        <div>
                          <p className="font-semibold text-sm text-gray-900">Traditional cuisine</p>
                          <p className="text-sm text-gray-600">I studied at the Conservatory of the Culture of Mexican Cuisine.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setShowLogin(true)}
                    className="mt-6 w-full border border-gray-900 text-gray-900 font-semibold py-3 rounded-xl hover:bg-gray-50 transition-colors text-sm"
                  >
                    Message {hostName}
                  </button>
                  <p className="text-xs text-gray-400 text-center mt-2">
                    To help protect your payment, always use Airbnb to send money and communicate with hosts.
                  </p>
                </div>

                {/* My specialties */}
                <div className="border-t border-gray-100 pt-8">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">My specialties</h2>
                  <div className="grid grid-cols-2 gap-2">
                    <img
                      src={SPECIALTIES[0]}
                      alt="specialty"
                      className="col-span-1 row-span-2 rounded-xl object-cover w-full h-full aspect-square"
                    />
                    <img src={SPECIALTIES[1]} alt="specialty" className="rounded-xl object-cover w-full aspect-square" />
                    <img src={SPECIALTIES[2]} alt="specialty" className="rounded-xl object-cover w-full aspect-square" />
                  </div>
                </div>

                {/* Map */}
                <div className="border-t border-gray-100 pt-8">
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">My specialties</h2>
                  <p className="text-sm text-gray-600 mb-4">
                    I travel to guests in the area outlined on the map. To book in a different location, you can message me.
                  </p>
                  <div className="rounded-2xl overflow-hidden h-64 bg-gray-100">
                    <iframe
                      title="map"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d240868.3!2d-99.1332!3d19.4326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1ff35f5bd1563%3A0x6c366f0e2de02ff7!2sMexico%20City!5e0!3m2!1sen!2smx!4v1234567890"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* Things to know */}
                <div className="border-t border-gray-100 pt-8">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Things to know</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm text-gray-700">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <p className="font-semibold text-gray-900">Guest requirements</p>
                      </div>
                      <p>Guests ages 2 and up can attend.</p>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <p className="font-semibold text-gray-900">Accessibility</p>
                      </div>
                      <p>Message your host for details.</p>
                      <button className="underline text-gray-900 font-medium mt-1">Learn more</button>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <p className="font-semibold text-gray-900">Cancellation policy</p>
                      </div>
                      <p>Cancel at least 3 days before the start time for a full refund.</p>
                    </div>
                  </div>
                </div>

                {/* Vetted badge */}
                <div className="rounded-2xl p-10 flex flex-col items-center text-center gap-4 bg-[#f0ede8]">
                  {/* Gold wax seal — Airbnb style */}
                 <div className="h-36 w-36">
                  <img src="https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-PDPM13TmpAssets/original/e6d5056c-e3a2-475a-ba6c-7ac0cfb2b637.png?im_w=240" alt="" />
                 </div>
                  <h3 className="text-2xl font-semibold text-gray-900 leading-snug max-w-xs">
                    Chefs on Airbnb are vetted for quality
                  </h3>
                  <p className="text-sm text-gray-600 max-w-sm leading-relaxed">
                    Chefs are evaluated for their professional experience, portfolio of creative menus, and reputation for excellence.
                  </p>
                  <button className="text-sm font-semibold underline text-gray-900">Learn more</button>
                </div>

                <p className="text-sm text-gray-400 underline cursor-pointer pb-8">See an issue? Report this listing.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <LoginModal isOpen={showLogin} onClose={() => setShowLogin(false)} />

      {/* Session detail popup */}
      {sessionPopup && (
        <div
          className="fixed inset-0 bg-black/60 z-[120] flex items-center justify-center p-4"
          onClick={() => setSessionPopup(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl w-[800px] max-h-[420px] flex overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Left: main image + thumbnails */}
            <div className="flex gap-2 p-3 bg-white">
              {/* Thumbnail strip */}
              <div className="flex flex-col gap-2">
                {sessions.map((s) => (
                  <img
                    key={s.id}
                    src={s.image}
                    alt={s.name}
                    onClick={() => setSessionPopup(s)}
                    className={`w-14 h-14 rounded-lg object-cover cursor-pointer transition-all ${
                      sessionPopup.id === s.id ? "ring-2 ring-gray-900" : "opacity-60 hover:opacity-100"
                    }`}
                  />
                ))}
              </div>
              {/* Main image */}
              <div className="w-80 sm:w-[480px] h-full rounded-xl overflow-hidden flex-shrink-0">
                <img
                  src={sessionPopup.image}
                  alt={sessionPopup.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right: info */}
            <div className="flex-1 p-6 flex flex-col justify-center relative">
              <button
                onClick={() => setSessionPopup(null)}
                className="absolute top-4 right-4 p-1.5 hover:bg-gray-100 rounded-full transition-colors"
              >
                <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <h2 className="text-2xl font-bold text-gray-900 mt-4">{sessionPopup.name}</h2>
              <p className="text-sm text-gray-600 mt-2">
                <span className="font-semibold text-gray-900">${sessionPopup.price}</span> / guest
                {" · "}Minimum ${sessionPopup.minBooking} to book
              </p>
              <p className="text-sm text-gray-600 mt-4 leading-relaxed">{sessionPopup.description}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ServiceModal;
