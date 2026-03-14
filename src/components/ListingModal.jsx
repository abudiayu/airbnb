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
        onClick={onClose}
        className="fixed top-20 left-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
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
        
        {/* Image Gallery - 2×2 equal grid (left col stacked, right col stacked) */}
        <div className="relative rounded-xl overflow-hidden mb-8 h-[400px]">
          <div className="grid grid-cols-2 grid-rows-2 gap-2 h-full">
            {images.slice(0, 4).map((img, index) => (
              <div key={index} className="cursor-pointer overflow-hidden">
                <img
                  src={img}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover hover:brightness-90 transition-all"
                />
              </div>
            ))}
          </div>

          <button className="absolute bottom-4 right-4 bg-white px-4 py-2 rounded-lg border border-gray-900 font-semibold text-sm hover:bg-gray-50 transition-colors flex items-center gap-2">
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

            {/* Things to know */}
            <div className="py-8 border-b border-gray-200">
              <h2 className="text-xl font-semibold mb-6">Things to know</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* House rules */}
                <div>
                  <h3 className="font-semibold mb-4">House rules</h3>
                  <div className="space-y-3 text-gray-700">
                    <div>Check-in: After 3:00 PM</div>
                    <div>Checkout: 11:00 AM</div>
                    <div>2 guests maximum</div>
                  </div>
                  <button className="mt-4 font-semibold underline text-gray-900 hover:text-gray-600">
                    Show more
                  </button>
                </div>

                {/* Safety & property */}
                <div>
                  <h3 className="font-semibold mb-4">Safety & property</h3>
                  <div className="space-y-3 text-gray-700">
                    <div>No carbon monoxide alarm</div>
                    <div>No smoke alarm</div>
                    <div>Security camera/recording device</div>
                  </div>
                  <button className="mt-4 font-semibold underline text-gray-900 hover:text-gray-600">
                    Show more
                  </button>
                </div>

                {/* Cancellation policy */}
                <div>
                  <h3 className="font-semibold mb-4">Cancellation policy</h3>
                  <div className="space-y-3 text-gray-700">
                    <div>Free cancellation before Mar 8</div>
                    <div>Review the Host's full cancellation policy which applies even if you cancel for illness or disruptions caused by COVID-19.</div>
                  </div>
                  <button className="mt-4 font-semibold underline text-gray-900 hover:text-gray-600">
                    Show more
                  </button>
                </div>
              </div>
            </div>

            {/* Reviews Section */}
            <div className="py-8 border-b border-gray-200">
              <div className="flex items-center gap-2 mb-8">
                <svg className="w-6 h-6 text-gray-900" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <h2 className="text-xl font-semibold">5.0 · 45 reviews</h2>
              </div>

              {/* Guest favorite badge */}
              <div className="flex items-center gap-6 mb-8 p-6 bg-gray-50 rounded-xl">
                <div className="text-6xl">🏆</div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Guest favorite</h3>
                  <p className="text-gray-700">
                    This home is in the <span className="font-semibold">top 1%</span> of eligible listings based on ratings, reviews, and reliability
                  </p>
                </div>
              </div>

              {/* Rating breakdown */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {/* Overall rating bars */}
                <div>
                  <h3 className="font-semibold mb-4">Overall rating</h3>
                  <div className="space-y-2">
                    {[
                      { stars: 5, percentage: 100 },
                      { stars: 4, percentage: 0 },
                      { stars: 3, percentage: 0 },
                      { stars: 2, percentage: 0 },
                      { stars: 1, percentage: 0 }
                    ].map((item) => (
                      <div key={item.stars} className="flex items-center gap-3">
                        <span className="text-sm w-2">{item.stars}</span>
                        <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gray-900 rounded-full"
                            style={{ width: `${item.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Category ratings */}
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Cleanliness", rating: "5.0", icon: (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                      </svg>
                    )},
                    { label: "Accuracy", rating: "5.0", icon: (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )},
                    { label: "Check-in", rating: "5.0", icon: (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                      </svg>
                    )},
                    { label: "Communication", rating: "5.0", icon: (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                    )},
                    { label: "Location", rating: "5.0", icon: (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    )},
                    { label: "Value", rating: "5.0", icon: (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                      </svg>
                    )}
                  ].map((category) => (
                    <div key={category.label} className="flex items-start gap-3">
                      <div className="text-gray-700">{category.icon}</div>
                      <div>
                        <div className="font-semibold text-sm">{category.label}</div>
                        <div className="text-sm text-gray-600">{category.rating}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Location Map */}
            <div className="py-8">
              <h2 className="text-xl font-semibold mb-6">Where you'll be</h2>
              <div className="rounded-xl overflow-hidden mb-4">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.1739899625!2d55.27440731501205!3d25.197197383881!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43496ad9c645%3A0xbde66e5084295162!2sBurj%20Khalifa!5e0!3m2!1sen!2sae!4v1234567890"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
              <p className="text-gray-700 mb-2 font-semibold">{listing.location}</p>
              <p className="text-gray-600">
                Located in the heart of the city with easy access to major attractions, restaurants, and shopping centers.
              </p>
            </div>

            {/* Meet your host */}
            <div className="py-8 border-t border-gray-200">
              <h2 className="text-xl font-semibold mb-6">Meet your host</h2>
              <div className="bg-white border border-gray-300 rounded-xl p-8">
                <div className="flex items-start gap-6 mb-6">
                  <div className="text-center">
                    <img
                      src="https://i.pravatar.cc/150?img=12"
                      alt="Host"
                      className="w-24 h-24 rounded-full mb-2"
                    />
                    <h3 className="font-semibold text-lg">Abdul Qadir</h3>
                    <p className="text-sm text-gray-600">Superhost</p>
                  </div>
                  <div className="flex-1">
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div>
                        <div className="text-xl font-semibold">{listing.reviews}</div>
                        <div className="text-xs text-gray-600">Reviews</div>
                      </div>
                      <div>
                        <div className="text-xl font-semibold">{listing.rating}★</div>
                        <div className="text-xs text-gray-600">Rating</div>
                      </div>
                      <div>
                        <div className="text-xl font-semibold">11</div>
                        <div className="text-xs text-gray-600">Months hosting</div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 mb-4">
                      Response rate: 100%<br />
                      Responds within an hour
                    </p>
                    <button 
                      className="w-full border border-gray-900 rounded-lg py-3 font-semibold hover:bg-gray-50 transition-colors">
                      Message host
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 border border-gray-300 rounded-xl p-6 shadow-xl">
              {/* Rare find badge */}
              <div className="flex items-center gap-2 mb-4 p-3 bg-pink-50 rounded-lg">
                <span className="text-pink-500">💎</span>
                <span className="text-sm font-semibold">Rare find! This place is usually booked</span>
              </div>

              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-2xl font-semibold">${listing.price}</span>
                <span className="text-gray-600">for {nights} {nights === 1 ? 'night' : 'nights'}</span>
              </div>

              <div className="border border-gray-300 rounded-lg mb-4">
                <div className="grid grid-cols-2 border-b border-gray-300">
                  <button
                    onClick={() => setIsCalendarOpen(true)}
                    className="p-3 border-r border-gray-300 text-left hover:bg-gray-50 transition-colors flex items-start gap-2"
                  >
                    <svg className="w-4 h-4 mt-0.5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <div className="flex-1">
                      <div className="text-xs font-semibold uppercase">Check-in</div>
                      <div className="text-sm text-gray-900">{formatDate(checkInDate)}</div>
                    </div>
                  </button>
                  <button
                    onClick={() => setIsCalendarOpen(true)}
                    className="p-3 text-left hover:bg-gray-50 transition-colors flex items-start gap-2"
                  >
                    <svg className="w-4 h-4 mt-0.5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <div className="flex-1">
                      <div className="text-xs font-semibold uppercase">Checkout</div>
                      <div className="text-sm text-gray-900">{formatDate(checkOutDate)}</div>
                    </div>
                  </button>
                </div>
                <div className="relative" ref={guestDropdownRef}>
                  <button
                    onClick={() => setShowGuestDropdown(!showGuestDropdown)}
                    className="w-full p-3 text-left hover:bg-gray-50 transition-colors"
                  >
                    <div className="text-xs font-semibold uppercase">Guests</div>
                    <div className="text-sm text-gray-900">{guests} {guests === 1 ? 'guest' : 'guests'}</div>
                  </button>
                  
                  {/* Guest Dropdown */}
                  {showGuestDropdown && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-xl z-10 p-4">
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-semibold">Guests</span>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => setGuests(Math.max(1, guests - 1))}
                            disabled={guests <= 1}
                            className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-colors ${
                              guests <= 1
                                ? "border-gray-200 text-gray-300 cursor-not-allowed"
                                : "border-gray-400 text-gray-600 hover:border-gray-900 hover:text-gray-900"
                            }`}
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                            </svg>
                          </button>
                          <span className="w-8 text-center font-semibold">{guests}</span>
                          <button
                            onClick={() => setGuests(guests + 1)}
                            className="w-8 h-8 rounded-full border-2 border-gray-400 text-gray-600 hover:border-gray-900 hover:text-gray-900 flex items-center justify-center transition-colors"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                          </button>
                        </div>
                      </div>
                      <button
                        onClick={() => setShowGuestDropdown(false)}
                        className="w-full py-2 text-sm font-semibold text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
                      >
                        Close
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <button 
                onClick={handleReserve}
                className="w-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold py-3 rounded-lg hover:from-rose-600 hover:to-pink-600 transition-all mb-4"
              >
                Reserve
              </button>

              <p className="text-center text-sm text-gray-600 mb-6">You won't be charged yet</p>

              <div className="space-y-3 pb-6 border-b border-gray-200">
                <div className="flex justify-between">
                  <span className="underline">${listing.price} x {nights} {nights === 1 ? 'night' : 'nights'}</span>
                  <span>${listing.price * nights}</span>
                </div>
                <div className="flex justify-between">
                  <span className="underline">Cleaning fee</span>
                  <span>${cleaningFee}</span>
                </div>
                <div className="flex justify-between">
                  <span className="underline">Service fee</span>
                  <span>${serviceFee}</span>
                </div>
              </div>

              <div className="flex justify-between font-semibold pt-6">
                <span>Total</span>
                <span>${totalPrice}</span>
              </div>

              <button className="w-full mt-6 text-sm text-gray-600 hover:underline flex items-center justify-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
                </svg>
                Report this listing
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Airbnb Originals footer */}
      <div className="bg-[#f0ede8] py-16 px-6 text-center">
        <div className="max-w-sm mx-auto">
          <div className="text-6xl mb-6">🪶</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Airbnb Originals are<br />designed for Airbnb
          </h2>
          <p className="text-sm text-gray-700 mb-8">
            Airbnb Originals are vetted for quality and hosted by the world's most interesting people.{" "}
            <a href="#" className="underline font-medium hover:text-gray-900">Learn more</a>
          </p>
        </div>
        <p className="text-sm text-gray-600 mt-8">
          See an issue?{" "}
          <a href="#" className="underline font-medium hover:text-gray-900">Report this listing</a>
        </p>
      </div>

      {/* Booking Calendar Modal */}
      <BookingCalendar
        isOpen={isCalendarOpen}
        onClose={() => setIsCalendarOpen(false)}
        onSelectDates={handleSelectDates}
        initialCheckIn={checkInDate}
        initialCheckOut={checkOutDate}
      />
    </div>
  );
};

export default ListingModal;
