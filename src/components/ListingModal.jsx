import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import BookingCalendar from "./BookingCalendar";

const ListingModal = ({ listing, isOpen, onClose }) => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("photos");
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [checkInDate, setCheckInDate] = useState(new Date(2026, 2, 13)); // March 13, 2026
  const [checkOutDate, setCheckOutDate] = useState(new Date(2026, 2, 15)); // March 15, 2026
  const [guests, setGuests] = useState(1);
  const [showGuestDropdown, setShowGuestDropdown] = useState(false);
  const guestDropdownRef = useRef(null);

  const handleReserve = () => {
    onClose();
    navigate(`/book/${listing.id}`, {
      state: {
        listing,
        checkInDate,
        checkOutDate,
        guests
      }
    });
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (guestDropdownRef.current && !guestDropdownRef.current.contains(event.target)) {
        setShowGuestDropdown(false);
      }
    };

    if (showGuestDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showGuestDropdown]);

  if (!isOpen || !listing) return null;

  const images = listing.images || [listing.image];

  const formatDate = (date) => {
    return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
  };

  const handleSelectDates = (checkIn, checkOut) => {
    setCheckInDate(checkIn);
    setCheckOutDate(checkOut);
  };

  const calculateNights = () => {
    if (!checkInDate || !checkOutDate) return 0;
    return Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));
  };

  const nights = calculateNights();
  const cleaningFee = 50;
  const serviceFee = 146;
  const totalPrice = listing.price * nights + cleaningFee + serviceFee;

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
      {/* Navbar - Always Visible */}
      <Navbar />

      {/* Close Button */}
        <button
          onClick={onClose} // this calls the modal close function
          className="fixed top-20 left-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

      {/* Sticky Navigation Tabs */}
      <div className="sticky top-20 bg-white border-b border-gray-200 z-40">
        <div className="max-w-[1120px] mx-auto px-6 sm:px-10 lg:px-20">
          <div className="flex gap-8">
            {["Photos", "Amenities", "Reviews", "Location"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveSection(tab.toLowerCase())}
                className={`py-4 text-sm font-semibold transition-colors relative ${
                  activeSection === tab.toLowerCase()
                    ? "text-gray-900"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {tab}
                {activeSection === tab.toLowerCase() && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900"></div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[1120px] mx-auto px-6 sm:px-10 lg:px-20 py-8">
        {/* Title */}
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">{listing.title}</h1>
        
        {/* Image Gallery — 1 big left, 2×2 grid right (Airbnb style) */}
        <div className="relative flex flex-col md:flex-row gap-2 rounded-xl overflow-hidden mb-8 h-auto md:h-[320px]">
          {/* Large image — left ~55% */}
          <div className="w-full md:w-[55%] h-[220px] md:h-full flex-shrink-0 overflow-hidden">
            <img
              src={images[0]}
              alt="Main"
              className="w-full h-full object-cover hover:brightness-95 transition-all cursor-pointer"
            />
          </div>
          {/* 2×2 grid — right ~45% */}
          <div className="w-full md:w-[45%] grid grid-cols-2 grid-rows-2 gap-2 h-[220px] md:h-full">
            {images.slice(1, 5).map((img, i) => (
              <div key={i} className="overflow-hidden">
                <img
                  src={img}
                  alt={`Gallery ${i + 1}`}
                  className="w-full h-full object-cover hover:brightness-95 transition-all cursor-pointer"
                />
              </div>
            ))}
          </div>

          <button className="absolute bottom-4 right-4 bg-white px-4 py-2 rounded-lg border border-gray-300 font-semibold text-sm hover:bg-gray-50 transition-colors flex items-center gap-2 shadow-sm">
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
            {/* Property Info */}
            <div className="pb-8 border-b border-gray-200">
              <h2 className="text-xl font-semibold mb-2">
                Entire guest suite in {listing.location.split(',')[0]}
              </h2>
              <div className="text-gray-600">
                2 guests · 1 bedroom · 1 bed · 1 bath
              </div>
            </div>

            {/* Guest Favorite Badge */}
            {listing.isSuperhost && (
              <div className="py-8 border-b border-gray-200">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-4xl">🏆</div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Guest favorite</h3>
                    <p className="text-gray-600 text-sm">
                      One of the most loved homes on Airbnb, according to guests
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-8 mt-4">
                  <div className="text-center">
                    <div className="text-2xl font-semibold">{listing.rating}</div>
                    <div className="text-xs text-gray-600">Rating</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-semibold">{listing.reviews}</div>
                    <div className="text-xs text-gray-600">Reviews</div>
                  </div>
                </div>
              </div>
            )}

            {/* Host Info */}
            <div className="py-8 border-b border-gray-200">
              <div className="flex items-center gap-4 mb-6">
                <img
                  src="https://i.pravatar.cc/150?img=12"
                  alt="Host"
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <h3 className="font-semibold">Hosted by Abdul Qadir</h3>
                  <p className="text-sm text-gray-600">Superhost · 11 months hosting</p>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="py-8 border-b border-gray-200 space-y-6">
              <div className="flex gap-4">
                <div className="text-2xl">🏆</div>
                <div>
                  <h3 className="font-semibold mb-1">Top 1% of homes</h3>
                  <p className="text-gray-600 text-sm">This home is one of the highest ranked based on ratings, reviews, and reliability.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-2xl">🔑</div>
                <div>
                  <h3 className="font-semibold mb-1">Exceptional check-in experience</h3>
                  <p className="text-gray-600 text-sm">Recent guests gave the check-in process a 5-star rating.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-2xl">🏠</div>
                <div>
                  <h3 className="font-semibold mb-1">Extra spacious</h3>
                  <p className="text-gray-600 text-sm">Guests love this home's spaciousness for a comfortable stay.</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="py-8 border-b border-gray-200">
              <p className="text-gray-700 leading-relaxed">
                Experience luxury living in the heart of {listing.location}. This stunning apartment offers breathtaking views and features modern amenities throughout. Perfect for families or business travelers seeking comfort and convenience.
              </p>
            </div>

            {/* Select Dates - Availability Calendar */}
            <div className="py-8 border-b border-gray-200">
              <div className="mb-6">
                <h2 className="text-2xl font-semibold mb-1">
                  {nights > 0 ? `${nights} ${nights === 1 ? 'night' : 'nights'} in ${listing.location.split(',')[0]}` : "Select dates"}
                </h2>
                {checkInDate && checkOutDate && (
                  <p className="text-gray-600">
                    {checkInDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} - {checkOutDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </p>
                )}
              </div>
              
              {/* Inline Calendar - Two Months Side by Side */}
              <div className="grid grid-cols-2 gap-8 mb-4">
                {[0, 1].map((monthOffset) => {
                  const displayMonth = new Date(checkInDate.getFullYear(), checkInDate.getMonth() + monthOffset);
                  const year = displayMonth.getFullYear();
                  const month = displayMonth.getMonth();
                  const firstDay = new Date(year, month, 1);
                  const lastDay = new Date(year, month + 1, 0);
                  const daysInMonth = lastDay.getDate();
                  const startingDayOfWeek = firstDay.getDay();
                  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
                  const daysOfWeek = ["S", "M", "T", "W", "T", "F", "S"];

                  const days = [];
                  for (let i = 0; i < startingDayOfWeek; i++) {
                    days.push(null);
                  }
                  for (let day = 1; day <= daysInMonth; day++) {
                    days.push(new Date(year, month, day));
                  }

                  const isDateInRange = (date) => {
                    if (!date || !checkInDate || !checkOutDate) return false;
                    return date > checkInDate && date < checkOutDate;
                  };

                  const isDateSelected = (date) => {
                    if (!date) return false;
                    return (checkInDate && date.getTime() === checkInDate.getTime()) || 
                           (checkOutDate && date.getTime() === checkOutDate.getTime());
                  };

                  return (
                    <div key={monthOffset}>
                      <h3 className="font-semibold mb-4 text-center">{monthNames[month]} {year}</h3>
                      <div className="grid grid-cols-7 gap-1 mb-2">
                        {daysOfWeek.map((day, i) => (
                          <div key={i} className="text-center text-xs font-semibold text-gray-600 py-2">{day}</div>
                        ))}
                      </div>
                      <div className="grid grid-cols-7 gap-1">
                        {days.map((date, i) => (
                          <button
                            key={i}
                            disabled={!date}
                            className={`aspect-square flex items-center justify-center text-sm rounded-full transition-colors ${
                              !date ? "invisible" :
                              isDateSelected(date) ? "bg-gray-900 text-white font-semibold" :
                              isDateInRange(date) ? "bg-gray-100" :
                              "hover:border-2 hover:border-gray-900"
                            }`}
                          >
                            {date ? date.getDate() : ""}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <button 
                onClick={() => {
                  setCheckInDate(null);
                  setCheckOutDate(null);
                }}
                className="text-sm font-semibold underline hover:text-gray-600 transition-colors"
              >
                Clear dates
              </button>
            </div>

            {/* Amenities */}
            <div className="py-8 border-b border-gray-200">
              <h2 className="text-xl font-semibold mb-6">What this place offers</h2>
              <div className="grid grid-cols-2 gap-4">
                {/* Wifi */}
                <div className="flex items-center gap-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                  </svg>
                  <span>Wifi</span>
                </div>
                
                {/* Kitchen */}
                <div className="flex items-center gap-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6h18M3 12h18M3 18h18" />
                  </svg>
                  <span>Kitchen</span>
                </div>
                
                {/* Free parking */}
                <div className="flex items-center gap-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                  </svg>
                  <span>Free parking</span>
                </div>
                
                {/* Air conditioning */}
                <div className="flex items-center gap-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                  <span>Air conditioning</span>
                </div>
                
                {/* Washer */}
                <div className="flex items-center gap-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4h16v16H4V4z" />
                    <circle cx="12" cy="13" r="4" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
                  </svg>
                  <span>Washer</span>
                </div>
                
                {/* Dryer */}
                <div className="flex items-center gap-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4h16v16H4V4z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 13l4 4 4-4" />
                  </svg>
                  <span>Dryer</span>
                </div>
                
                {/* TV */}
                <div className="flex items-center gap-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>TV</span>
                </div>
                
                {/* Pool */}
                <div className="flex items-center gap-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 17c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1M3 12c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1M12 7a3 3 0 100-6 3 3 0 000 6z" />
                  </svg>
                  <span>Pool</span>
                </div>
                
                {/* Gym */}
                <div className="flex items-center gap-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12h2m14 0h2M7 12h10M7 8l-2 4 2 4m10-8l2 4-2 4" />
                  </svg>
                  <span>Gym</span>
                </div>
                
                {/* Elevator */}
                <div className="flex items-center gap-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
                  </svg>
                  <span>Elevator</span>
                </div>
              </div>
            </div>

            {/* Reviews Section */}
            <div className="py-8 border-b border-gray-200">
              {/* Header */}
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg">⭐</span>
                <span className="font-semibold text-lg">5.0</span>
              </div>
              <p className="text-sm text-gray-600 mb-1">Rated 5.0 out of 5 from 16 reviews.</p>

              {/* Guest favorite badge */}
              <div className="flex items-center gap-3 mb-6 p-4 bg-gray-50 rounded-xl">
                <span className="text-3xl">🏆</span>
                <div>
                  <p className="font-semibold text-sm">Guest favorite</p>
                  <p className="text-xs text-gray-600">This home is in the top 10% of eligible listings based on ratings, reviews, and reliability</p>
                </div>
              </div>

              {/* Horizontal scrollable review cards */}
              <p className="text-xs text-gray-500 mb-3">1 of 16 items showing</p>
              <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide" style={{ scrollSnapType: "x mandatory" }}>
                {[
                  { name: "Ellie", years: 8, date: "1 day ago", text: "Louis was such a lovely host, really friendly and always very responsive. The house was stunning looked just like the photos and was great. Super clean. Would stay again! Thank you." },
                  { name: "Rebecca", years: 2, date: "February 2026", text: "Had the pleasure of staying in this beautiful 3 bed house.. for my sons 10th birthday he very much enjoyed playing with the activitie table. The host Louis was fantastic and if i come up that way again will deffo be booking here again well worth the money. Thank you so much ❤️" },
                  { name: "Claire", years: 3, date: "January 2026", text: "Booked this place for our contractors as the location was perfect. Louis has been a great host, smooth check in, plenty of information, and very responsive. The place itself was brilliant. Would book again and highly recommend." },
                  { name: "Ceyda", years: 2, date: "December 2025", text: "Spectacular host and home! Extremely clean, spacious and exactly as described. Louis the host is very helpful, responsive & friendly. The property was perfect and we all felt right at home. Thank you ever so much!" },
                  { name: "James", years: 3, date: "January 2026", text: "Great place to stay while we were working in the area. Would definitely recommend staying at this property" },
                  { name: "Anwar", years: 11, date: "January 2026", text: "very nice house and all facilities and ammenities are as described." },
                  { name: "Enver", years: 7, date: "December 2025", text: "Place was really clean and had absolutely everything you need and more will absolutely be staying again" },
                  { name: "Gareth", years: 3, date: "December 2025", text: "we were staying there first work. place was immaculate and host very responsive. local shop down the road and excellent chippy. would definitely recommend" },
                  { name: "Clare", years: 3, date: "3 weeks ago", text: "Lovely clean and well equipped property. Will stay again! Thanks Louis" },
                  { name: "Antonio", years: 7, date: "December 2025", text: "10/10 very clean and very easy to check in! Beautiful and pristine accommodation" },
                  { name: "Lee", years: 4, date: "February 2026", text: "Very pleased with the accommodation, would stay again!" },
                  { name: "Stephen", years: 8, date: "January 2026", text: "Great stay for a nice family get-away!" },
                  { name: "Kenneth", years: 7, date: "February 2026", text: "excellent host" },
                  { name: "Sue", years: 10, date: "February 2026", text: "Highly recommended" },
                  { name: "Rikin", years: 11, date: "December 2025", text: "Great place. Super clean" },
                  { name: "Dan", years: 11, date: "November 2025", text: "Good host" },
                ].map((review, idx) => (
                  <div
                    key={review.name}
                    className="flex-shrink-0 w-72 border border-gray-200 rounded-2xl p-4 flex flex-col gap-3"
                    style={{ scrollSnapAlign: "start" }}
                  >
                    {/* Reviewer info */}
                    <div className="flex items-center gap-3">
                      <img
                        src={`https://i.pravatar.cc/150?img=${idx + 1}`}
                        alt={review.name}
                        className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                      />
                      <div>
                        <p className="font-semibold text-sm">{review.name}</p>
                        <p className="text-xs text-gray-500">{review.years} years on Airbnb</p>
                      </div>
                    </div>
                    {/* Stars + date */}
                    <div className="flex items-center gap-2">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className="w-3 h-3 text-gray-900" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-xs text-gray-500">· {review.date}</span>
                    </div>
                    {/* Review text */}
                    <p className="text-sm text-gray-700 line-clamp-4 leading-relaxed">{review.text}</p>
                    <button className="text-xs font-semibold underline text-gray-900 hover:text-gray-600 text-left">Show more</button>
                  </div>
                ))}
              </div>
            </div>

            {/* Location — title + description above full-width map */}
            <div className="py-8">
              <h2 className="text-xl font-semibold mb-2">Where you'll be</h2>
              <p className="text-gray-700 font-semibold mb-1">{listing.location}</p>
              <p className="text-gray-600 text-sm mb-6">
                Located in the heart of the city with easy access to major attractions, restaurants, and shopping centers.
              </p>
            </div>

          </div>

          {/* Right Column - Booking Card */}
          <div className=" hidden md:block">
            <div className="sticky top-32 border border-gray-300 rounded-xl p-3 shadow-lg w-full max-w-[280px]">

              {/* Price + breakdown link */}
              <div className="flex items-baseline justify-between mb-0.5">
                <span className="text-xl font-semibold">${listing.price}</span>
                <button className="text-[10px] font-semibold underline text-gray-600 hover:text-gray-900">
                  Show price breakdown
                </button>
              </div>
              <p className="text-xs text-gray-500 mb-3">for {nights} {nights === 1 ? 'night' : 'nights'}</p>

              {/* Dates + Guests */}
              <div className="border border-gray-300 rounded-lg mb-3 text-xs">
                <div className="grid grid-cols-2 border-b border-gray-300">
                  <button onClick={() => setIsCalendarOpen(true)} className="p-2 border-r border-gray-300 text-left hover:bg-gray-50 transition-colors">
                    <div className="text-[9px] font-semibold uppercase tracking-wide text-gray-500">Check-in</div>
                    <div className="text-gray-900">{formatDate(checkInDate)}</div>
                  </button>
                  <button onClick={() => setIsCalendarOpen(true)} className="p-2 text-left hover:bg-gray-50 transition-colors">
                    <div className="text-[9px] font-semibold uppercase tracking-wide text-gray-500">Checkout</div>
                    <div className="text-gray-900">{formatDate(checkOutDate)}</div>
                  </button>
                </div>
                <div className="relative" ref={guestDropdownRef}>
                  <button onClick={() => setShowGuestDropdown(!showGuestDropdown)} className="w-full p-2 text-left hover:bg-gray-50 transition-colors">
                    <div className="text-[9px] font-semibold uppercase tracking-wide text-gray-500">Guests</div>
                    <div className="text-gray-900">{guests} {guests === 1 ? 'guest' : 'guests'}</div>
                  </button>
                  {showGuestDropdown && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-xl z-10 p-3">
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-semibold text-xs">Guests</span>
                        <div className="flex items-center gap-2">
                          <button onClick={() => setGuests(Math.max(1, guests - 1))} disabled={guests <= 1}
                            className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-colors ${guests <= 1 ? "border-gray-200 text-gray-300 cursor-not-allowed" : "border-gray-400 text-gray-600 hover:border-gray-900"}`}>
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" /></svg>
                          </button>
                          <span className="w-5 text-center font-semibold text-xs">{guests}</span>
                          <button onClick={() => setGuests(guests + 1)}
                            className="w-7 h-7 rounded-full border-2 border-gray-400 text-gray-600 hover:border-gray-900 flex items-center justify-center transition-colors">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                          </button>
                        </div>
                      </div>
                      <button onClick={() => setShowGuestDropdown(false)} className="w-full py-1.5 text-xs font-semibold hover:bg-gray-50 rounded-lg transition-colors">Close</button>
                    </div>
                  )}
                </div>
              </div>

              {/* Rates */}
              <p className="text-[10px] font-semibold text-gray-700 mb-1.5 ">Rates</p>
              <div className="space-y-1.5 mb-3">
                <label className="flex items-start gap-2 border border-gray-300 rounded-lg p-2 cursor-pointer hover:border-gray-500 transition-colors">
                  <input type="radio" name="rate" defaultChecked className="mt-0.5 accent-gray-900 w-3 h-3" />
                  <div>
                    <p className="text-[11px] font-semibold text-gray-900">Non-refundable · ${(listing.price * nights * 0.95).toFixed(2)} total</p>
                    <p className="text-[10px] text-gray-500 mt-0.5 leading-tight">Free cancellation for 24 hours. After that, non-refundable.</p>
                  </div>
                </label>
                <label className="flex items-start gap-2 border border-gray-300 rounded-lg p-2 cursor-pointer hover:border-gray-500 transition-colors">
                  <input type="radio" name="rate" className="mt-0.5 accent-gray-900 w-3 h-3" />
                  <div>
                    <p className="text-[11px] font-semibold text-gray-900">Refundable · ${(listing.price * nights * 1.04).toFixed(2)} total</p>
                    <p className="text-[10px] text-gray-500 mt-0.5 leading-tight">Free cancellation before March 29. Partial refund after.</p>
                  </div>
                </label>
              </div>

              <button onClick={handleReserve} className="w-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold py-2 rounded-lg hover:from-rose-600 hover:to-pink-600 transition-all text-xs">
                Reserve
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width map — Airbnb style: contained with margins + border radius */}
      <div className="max-w-[1120px] mx-auto px-6 sm:px-10 lg:px-20 pb-10">
        <div className="rounded-2xl overflow-hidden border border-gray-200">
          <iframe
            title="Location map"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(listing.location)}&output=embed`}
            width="100%"
            style={{ border: 0, display: "block", height: "300px" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      {/* Neighborhood + Meet your host + Things to know — after map */}
      <div className="max-w-[1120px] mx-auto px-6 sm:px-10 lg:px-20 py-10 space-y-10">

        {/* Neighborhood highlights */}
        <div className="border-b border-gray-200 pb-10">
          <h2 className="text-xl font-semibold mb-3">Neighborhood highlights</h2>
          <p className="text-gray-700 text-sm leading-relaxed line-clamp-3">
            {listing.location.split(',')[0]} is a nice area with lots of restaurants and cafes. We eat out way too much so just ask me if you need any help finding a nice place to eat :-)
          </p>
          <button className="mt-2 text-sm font-semibold underline hover:text-gray-600 transition-colors">Show more</button>
        </div>

        {/* Meet your host */}
        <div className="border-b border-gray-200 pb-10">
          <h2 className="text-xl font-semibold mb-6">Meet your host</h2>
          <div className="flex flex-col sm:flex-row gap-8">
            {/* Host card */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col items-center text-center w-full sm:w-56 flex-shrink-0 shadow-sm">
              <img src="https://i.pravatar.cc/150?img=12" alt="Host" className="w-16 h-16 rounded-full mb-2" />
              <h3 className="font-semibold text-base">Abdul Qadir</h3>
              <p className="text-xs text-gray-500 mb-3">Host</p>
              <div className="grid grid-cols-3 gap-2 w-full text-center border-t border-gray-100 pt-3">
                <div>
                  <div className="font-semibold text-sm">{listing.reviews}</div>
                  <div className="text-[10px] text-gray-500">Reviews</div>
                </div>
                <div>
                  <div className="font-semibold text-sm">{listing.rating}</div>
                  <div className="text-[10px] text-gray-500">Rating</div>
                </div>
                <div>
                  <div className="font-semibold text-sm">5</div>
                  <div className="text-[10px] text-gray-500">Years hosting</div>
                </div>
              </div>
            </div>

            {/* Host details */}
            <div className="flex-1 space-y-3 text-sm text-gray-700">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" /></svg>
                <span>Speaks English, French, and German</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                <span>Lives in {listing.location}</span>
              </div>
              <button className="text-sm font-semibold underline hover:text-gray-600 transition-colors">Host details</button>

              <div className="pt-2 border-t border-gray-100 space-y-1 text-gray-600">
                <p>Response rate: 100%</p>
                <p>Responds within a day</p>
              </div>

              <button className="mt-2 border border-gray-900 rounded-lg px-5 py-2.5 text-sm font-semibold hover:bg-gray-50 transition-colors">
                Message host
              </button>

              <div className="flex items-start gap-2 bg-gray-50 rounded-xl p-3 mt-3">
                <svg className="w-4 h-4 text-gray-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                <p className="text-xs text-gray-600">To help protect your payment, always use Airbnb to send money and communicate with hosts.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Things to know */}
        <div>
          <h2 className="text-xl font-semibold mb-6">Things to know</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
            {/* Cancellation policy */}
            <div>
              <h3 className="font-semibold mb-3">Cancellation policy</h3>
              <p className="text-gray-600 leading-relaxed">Free cancellation for 24 hours. After that, the reservation is non-refundable.</p>
              <p className="text-gray-600 mt-1">Review this host's full policy for details.</p>
              <button className="mt-2 font-semibold underline hover:text-gray-600 transition-colors">Learn more</button>
            </div>
            {/* House rules */}
            <div>
              <h3 className="font-semibold mb-3">House rules</h3>
              <div className="space-y-1.5 text-gray-600">
                <p>Check-in: 3:00 PM – 10:00 PM</p>
                <p>Checkout before 11:00 AM</p>
                <p>2 guests maximum</p>
              </div>
              <button className="mt-2 font-semibold underline hover:text-gray-600 transition-colors">Learn more</button>
            </div>
            {/* Safety & property */}
            <div>
              <h3 className="font-semibold mb-3">Safety &amp; property</h3>
              <div className="space-y-1.5 text-gray-600">
                <p>Carbon monoxide alarm not reported</p>
                <p>Smoke alarm not reported</p>
                <p>Not suitable for infants (under 2 years)</p>
              </div>
              <button className="mt-2 font-semibold underline hover:text-gray-600 transition-colors">Learn more</button>
            </div>
          </div>
        </div>

      </div>

      <Footer />

      {/* Mobile bottom booking bar — replaces Search/Favorites/Profile on this page */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm text-gray-900 truncate">
            ${listing.price * nights} <span className="font-normal text-gray-600">for {nights} nights</span>
            <span className="text-gray-400 font-normal"> · Apr 3 – 5</span>
          </p>
          <p className="text-xs text-gray-500">${listing.price * nights} for {nights} nights</p>
          <p className="text-xs text-gray-500">$0 today · <span className="text-gray-700">Free cancellation before March 29</span></p>
        </div>
        <button
          onClick={handleReserve}
          className="flex-shrink-0 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold text-sm px-5 py-3 rounded-xl hover:from-rose-600 hover:to-pink-600 transition-all"
        >
          Reserve
        </button>
      </div>

      {/* Booking Calendar Modal */}
      <BookingCalendar
        isOpen={isCalendarOpen}
        onClose={() => setIsCalendarOpen(true)}
        onSelectDates={handleSelectDates}
        initialCheckIn={checkInDate}
        initialCheckOut={checkOutDate}
      />
    </div>
  );
};

export default ListingModal;
