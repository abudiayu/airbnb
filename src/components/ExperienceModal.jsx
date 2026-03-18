import { useState, useMemo } from "react";
import LoginModal from "./LoginModal";

function generateWeekSlots(weekOffset = 0) {
  const today = new Date(2026, 2, 17);
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() + weekOffset * 7);
  const TIMES = ["9:00 AM", "10:00 AM", "11:00 AM", "2:00 PM", "3:00 PM", "5:00 PM"];
  const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(startOfWeek);
    d.setDate(startOfWeek.getDate() + i);
    const isPast = d < today;
    const slots = isPast ? [] : TIMES.filter((_, j) => (i + j) % 3 !== 0).slice(0, 3);
    return { date: d, dayName: DAYS[d.getDay()], dayNum: d.getDate(), month: MONTHS[d.getMonth()], isPast, slots };
  });
}

const StarIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const DEFAULT_REVIEWS = [
  { name: "Sarah M.", location: "New York, USA", date: "February 2026", avatar: "https://i.pravatar.cc/150?img=5", comment: "An absolutely incredible experience. The passion for the work is infectious. We got to see parts of the venue most visitors never access. Highly recommend to anyone who loves art or wants to understand abstract expressionism." },
  { name: "James L.", location: "London, UK", date: "January 2026", avatar: "https://i.pravatar.cc/150?img=12", comment: "A wonderful host and educator. The behind-the-scenes access was truly special. I left with a completely new appreciation for the work and the craft in general." },
  { name: "Amara K.", location: "Toronto, Canada", date: "December 2025", avatar: "https://i.pravatar.cc/150?img=25", comment: "One of the best experiences I've had on Airbnb. The small group size made it feel very personal and the host made everything come alive." },
  { name: "David R.", location: "Chicago, IL", date: "November 2025", avatar: "https://i.pravatar.cc/150?img=33", comment: "Absolutely worth every penny. The knowledge of the collection is unmatched and the exclusive access made this feel like a truly VIP experience." },
];

const DEFAULT_WHAT_YOULL_DO = [
  { title: "Discover the art", desc: "Dive into the abstract work of the most famous painter you've never heard of.", image: "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?w=400&q=80" },
  { title: "Explore the show", desc: "Experience the range of work and the massive, vibrant paintings on view in the current exhibition.", image: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=400&q=80" },
  { title: "Exclusive access", desc: "Dive into the behind-the-scenes spaces with arts professionals.", image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&q=80" },
];

const SPECIALTIES = [
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
  "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400&q=80",
  "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=80",
];

const ReviewsRow = ({ reviews, reviewCount, rating }) => (
  <div className="border-t border-gray-100 mt-6 pt-6">
    <div className="flex items-center gap-2 mb-4">
      <StarIcon className="w-5 h-5 text-gray-900" />
      <span className="text-xl font-semibold text-gray-900">
        {reviewCount > 0 ? `${rating} · ${reviewCount} reviews` : "No reviews yet"}
      </span>
    </div>
    <div className="flex gap-4 overflow-x-auto pb-2 -mx-5 px-5 scrollbar-hide">
      {reviews.map((r, i) => (
        <div key={i} className="flex-shrink-0 w-72 border border-gray-200 rounded-2xl p-4 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-center gap-0.5 mb-1">
              {[...Array(5)].map((_, j) => <StarIcon key={j} className="w-3 h-3 text-gray-900" />)}
              <span className="text-xs text-gray-400 ml-1">· {r.date}</span>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed line-clamp-4">{r.comment || r.text}</p>
            <button className="text-sm font-semibold underline text-gray-900 mt-1">Show more</button>
          </div>
          <div className="flex items-center gap-3 mt-2">
            <img src={r.avatar || `https://i.pravatar.cc/40?u=${r.name}${i}`} alt={r.name} className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-gray-900">{r.name}</p>
              <p className="text-xs text-gray-500">{r.location}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
    <button className="mt-5 w-full bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold py-3.5 rounded-2xl transition-colors text-sm">Show all reviews</button>
    <p className="text-xs text-gray-400 underline text-center mt-3">Learn how reviews work</p>
  </div>
);

const ExperienceModal = ({ experience, isOpen, onClose }) => {
  const [activeImage, setActiveImage] = useState(0);
  const [weekOffset, setWeekOffset] = useState(0);
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [guests, setGuests] = useState(1);
  const [showBooking, setShowBooking] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showAllPhotos, setShowAllPhotos] = useState(false);

  const weekSlots = useMemo(() => generateWeekSlots(weekOffset), [weekOffset]);

  if (!isOpen || !experience) return null;

  const images = experience.images?.length ? experience.images : [experience.image];
  const reviews = experience.reviewsList?.length ? experience.reviewsList : DEFAULT_REVIEWS;
  const reviewCount = experience.reviews ?? reviews.length;
  const rating = experience.rating ?? 4.95;
  const whatYoullDo = experience.whatYoullDo?.length ? experience.whatYoullDo : DEFAULT_WHAT_YOULL_DO;
  const price = experience.price ?? 50;
  const hostName = experience.host ?? "Your host";
  const hostAvatar = experience.hostAvatar ?? `https://i.pravatar.cc/150?u=${hostName}`;
  const included = experience.included ?? ["Professional guide", "All materials", "Refreshments"];
  const languages = experience.languages ?? ["English"];
  const duration = experience.duration ?? "2 hours";
  const location = experience.location ?? "";

  const totalPrice = price * guests;

  const handleDaySelect = (day) => {
    if (day.isPast || day.slots.length === 0) return;
    setSelectedDay(day);
    setSelectedTime(null);
  };

  const handleReserve = () => {
    if (!selectedDay || !selectedTime) return;
    setShowBooking(true);
  };

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 z-[50]" onClick={onClose} />

      {/* Modal */}
      <div className="fixed inset-0 z-[55] flex items-end sm:items-center justify-center pointer-events-none">
        <div className="pointer-events-auto w-full sm:max-w-2xl bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[95vh] overflow-y-auto">

          {/* Drag handle (mobile) */}
          <div className="flex justify-center pt-3 pb-1 sm:hidden">
            <div className="w-10 h-1 bg-gray-300 rounded-full" />
          </div>

          {/* Header */}
          <div className="flex items-center justify-between px-5 pt-4 pb-3 sticky top-0 bg-white z-10 border-b border-gray-100">
            <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 transition-colors" aria-label="Close">
              <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 hover:bg-gray-100 px-3 py-1.5 rounded-full transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
                Share
              </button>
              <button className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 hover:bg-gray-100 px-3 py-1.5 rounded-full transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                Save
              </button>
            </div>
          </div>

          <div className="px-5 pb-8">
            {/* Image gallery */}
            <div className="mt-4 relative rounded-2xl overflow-hidden aspect-[4/3] bg-gray-100">
              <img
                src={images[activeImage]}
                alt={experience.title}
                className="w-full h-full object-cover"
              />
              {images.length > 1 && (
                <>
                  <button
                    onClick={() => setActiveImage((p) => (p - 1 + images.length) % images.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 shadow transition-colors"
                    aria-label="Previous image"
                  >
                    <svg className="w-4 h-4 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setActiveImage((p) => (p + 1) % images.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 shadow transition-colors"
                    aria-label="Next image"
                  >
                    <svg className="w-4 h-4 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {images.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImage(i)}
                        className={`w-1.5 h-1.5 rounded-full transition-colors ${i === activeImage ? "bg-white" : "bg-white/50"}`}
                      />
                    ))}
                  </div>
                </>
              )}
              <button
                onClick={() => setShowAllPhotos(true)}
                className="absolute bottom-3 right-3 bg-white/90 hover:bg-white text-xs font-semibold text-gray-800 px-3 py-1.5 rounded-full shadow transition-colors"
              >
                Show all photos
              </button>
            </div>

            {/* Thumbnail strip */}
            {images.length > 1 && (
              <div className="flex gap-2 mt-2 overflow-x-auto scrollbar-hide">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`flex-shrink-0 w-16 h-12 rounded-xl overflow-hidden border-2 transition-colors ${i === activeImage ? "border-gray-900" : "border-transparent"}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Title & meta */}
            <div className="mt-5">
              <h1 className="text-2xl font-bold text-gray-900">{experience.title}</h1>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-sm text-gray-600">
                {location && <span>{location}</span>}
                {location && <span>·</span>}
                <span>{duration}</span>
                <span>·</span>
                <span>{experience.category}</span>
              </div>
              <div className="flex items-center gap-1.5 mt-2">
                <StarIcon className="w-4 h-4 text-gray-900" />
                <span className="text-sm font-semibold text-gray-900">{rating}</span>
                <span className="text-sm text-gray-500">({reviewCount} reviews)</span>
              </div>
            </div>

            {/* Host */}
            <div className="flex items-center gap-3 mt-5 border-t border-gray-100 pt-5">
              <img src={hostAvatar} alt={hostName} className="w-12 h-12 rounded-full object-cover" />
              <div>
                <p className="text-sm text-gray-500">Experience hosted by</p>
                <p className="text-base font-semibold text-gray-900">{hostName.replace("Hosted by ", "")}</p>
              </div>
            </div>

            {/* Description */}
            <div className="mt-5 border-t border-gray-100 pt-5">
              <p className="text-sm text-gray-700 leading-relaxed">{experience.description}</p>
            </div>

            {/* What you'll do */}
            <div className="mt-6 border-t border-gray-100 pt-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">What you'll do</h2>
              <div className="space-y-4">
                {whatYoullDo.map((item, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <img src={item.image} alt={item.title} className="w-20 h-16 rounded-xl object-cover flex-shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{item.title}</p>
                      <p className="text-sm text-gray-600 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* What's included */}
            <div className="mt-6 border-t border-gray-100 pt-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">What's included</h2>
              <ul className="space-y-2">
                {included.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                    <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Languages */}
            <div className="mt-6 border-t border-gray-100 pt-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Languages</h2>
              <p className="text-sm text-gray-700">{languages.join(", ")}</p>
            </div>

            {/* Host specialties photos */}
            <div className="mt-6 border-t border-gray-100 pt-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">More from this host</h2>
              <div className="flex gap-3 overflow-x-auto scrollbar-hide -mx-5 px-5">
                {SPECIALTIES.map((src, i) => (
                  <img key={i} src={src} alt="" className="flex-shrink-0 w-32 h-24 rounded-xl object-cover" />
                ))}
              </div>
            </div>

            {/* Availability calendar */}
            <div className="mt-6 border-t border-gray-100 pt-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-1">Choose a date</h2>
              <p className="text-sm text-gray-500 mb-4">Select a day to see available times</p>

              {/* Week navigation */}
              <div className="flex items-center justify-between mb-3">
                <button
                  onClick={() => setWeekOffset((w) => Math.max(0, w - 1))}
                  disabled={weekOffset === 0}
                  className={`p-2 rounded-full transition-colors ${weekOffset === 0 ? "text-gray-300 cursor-not-allowed" : "hover:bg-gray-100 text-gray-700"}`}
                  aria-label="Previous week"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <span className="text-sm font-medium text-gray-700">
                  {weekSlots[0].month} {weekSlots[0].dayNum} – {weekSlots[6].month} {weekSlots[6].dayNum}
                </span>
                <button
                  onClick={() => setWeekOffset((w) => w + 1)}
                  className="p-2 rounded-full hover:bg-gray-100 text-gray-700 transition-colors"
                  aria-label="Next week"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              {/* Day pills */}
              <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
                {weekSlots.map((day, i) => {
                  const isSelected = selectedDay?.dayNum === day.dayNum && selectedDay?.month === day.month;
                  const unavailable = day.isPast || day.slots.length === 0;
                  return (
                    <button
                      key={i}
                      onClick={() => handleDaySelect(day)}
                      disabled={unavailable}
                      className={`flex-shrink-0 flex flex-col items-center px-3 py-2 rounded-xl border transition-all text-xs
                        ${isSelected ? "border-gray-900 bg-gray-900 text-white" : unavailable ? "border-gray-100 text-gray-300 cursor-not-allowed bg-gray-50" : "border-gray-200 text-gray-700 hover:border-gray-400"}`}
                    >
                      <span className="font-medium">{day.dayName}</span>
                      <span className="text-base font-bold mt-0.5">{day.dayNum}</span>
                      {!unavailable && <span className="mt-0.5 text-[10px] opacity-70">{day.slots.length} slots</span>}
                    </button>
                  );
                })}
              </div>

              {/* Time slots */}
              {selectedDay && (
                <div className="mt-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">
                    Available times for {selectedDay.dayName}, {selectedDay.month} {selectedDay.dayNum}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedDay.slots.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`px-4 py-2 rounded-xl border text-sm font-medium transition-all
                          ${selectedTime === time ? "border-gray-900 bg-gray-900 text-white" : "border-gray-200 text-gray-700 hover:border-gray-400"}`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Guest count */}
            <div className="mt-6 border-t border-gray-100 pt-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Guests</h2>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900">Number of guests</p>
                  <p className="text-xs text-gray-500">${price} per person</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    disabled={guests <= 1}
                    className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-colors
                      ${guests <= 1 ? "border-gray-200 text-gray-300 cursor-not-allowed" : "border-gray-400 text-gray-700 hover:border-gray-900"}`}
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M20 12H4" />
                    </svg>
                  </button>
                  <span className="w-5 text-center text-sm font-semibold text-gray-900">{guests}</span>
                  <button
                    onClick={() => setGuests((g) => g + 1)}
                    className="w-8 h-8 rounded-full border-2 border-gray-400 text-gray-700 hover:border-gray-900 flex items-center justify-center transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Price summary */}
            {selectedDay && selectedTime && (
              <div className="mt-5 border-t border-gray-100 pt-5 space-y-2 text-sm">
                <div className="flex justify-between text-gray-700">
                  <span>${price} × {guests} guest{guests > 1 ? "s" : ""}</span>
                  <span className="font-medium">${totalPrice}</span>
                </div>
                <div className="flex justify-between font-semibold text-gray-900 pt-2 border-t border-gray-100">
                  <span>Total</span>
                  <span>${totalPrice}</span>
                </div>
                <p className="text-xs text-gray-400 text-center">You won't be charged yet</p>
              </div>
            )}

            {/* Reserve button */}
            <button
              onClick={handleReserve}
              disabled={!selectedDay || !selectedTime}
              className={`mt-5 w-full py-4 rounded-2xl font-semibold text-base transition-all
                ${selectedDay && selectedTime
                  ? "bg-rose-500 hover:bg-rose-600 text-white shadow-md"
                  : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}
            >
              {selectedDay && selectedTime ? `Reserve · $${totalPrice}` : "Select a date and time"}
            </button>

            {/* Reviews */}
            <ReviewsRow reviews={reviews} reviewCount={reviewCount} rating={rating} />
          </div>
        </div>
      </div>

      {/* All photos overlay */}
      {showAllPhotos && (
        <>
          <div className="fixed inset-0 bg-black/80 z-[70]" onClick={() => setShowAllPhotos(false)} />
          <div className="fixed inset-0 z-[75] flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">All photos</h3>
                <button onClick={() => setShowAllPhotos(false)} className="p-1.5 rounded-full hover:bg-gray-100">
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {images.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt=""
                    onClick={() => { setActiveImage(i); setShowAllPhotos(false); }}
                    className="w-full aspect-square object-cover rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
                  />
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Booking confirmation popup */}
      {showBooking && (
        <>
          <div className="fixed inset-0 bg-black/50 z-[80]" onClick={() => setShowBooking(false)} />
          <div className="fixed inset-0 z-[85] flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Confirm booking</h3>
                <button onClick={() => setShowBooking(false)} className="p-1.5 rounded-full hover:bg-gray-100">
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="space-y-3 text-sm text-gray-700">
                <div className="flex justify-between">
                  <span className="text-gray-500">Experience</span>
                  <span className="font-medium text-right max-w-[60%]">{experience.title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Date</span>
                  <span className="font-medium">{selectedDay?.dayName}, {selectedDay?.month} {selectedDay?.dayNum}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Time</span>
                  <span className="font-medium">{selectedTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Guests</span>
                  <span className="font-medium">{guests}</span>
                </div>
                <div className="flex justify-between border-t border-gray-100 pt-3 font-semibold text-gray-900">
                  <span>Total</span>
                  <span>${totalPrice}</span>
                </div>
              </div>
              <button
                onClick={() => { setShowBooking(false); setShowLogin(true); }}
                className="mt-5 w-full bg-rose-500 hover:bg-rose-600 text-white font-semibold py-3.5 rounded-2xl transition-colors"
              >
                Continue to payment
              </button>
              <p className="text-xs text-gray-400 text-center mt-2">You won't be charged yet</p>
            </div>
          </div>
        </>
      )}

      <LoginModal isOpen={showLogin} onClose={() => setShowLogin(false)} />
    </>
  );
};

export default ExperienceModal;
