import { useState, useRef, useEffect } from "react";
import LocationPopup from "./LocationPopup";
import DatePopup from "./DatePopup";
import GuestPopup from "./GuestPopup";

const SearchBarWithPopup = () => {
  const [activePopup, setActivePopup] = useState(null);
  const [location, setLocation] = useState("");
  const [dateRange, setDateRange] = useState({ checkIn: null, checkOut: null });
  const [guests, setGuests] = useState({ adults: 0, children: 0, infants: 0, pets: 0 });
  
  const searchBarRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchBarRef.current && !searchBarRef.current.contains(event.target)) {
        setActivePopup(null);
      }
    };

    if (activePopup) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [activePopup]);

  const formatDateRange = () => {
    if (!dateRange.checkIn && !dateRange.checkOut) return "Add dates";
    if (dateRange.checkIn && !dateRange.checkOut) {
      return dateRange.checkIn.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    }
    if (dateRange.checkIn && dateRange.checkOut) {
      return `${dateRange.checkIn.toLocaleDateString("en-US", { month: "short", day: "numeric" })} - ${dateRange.checkOut.toLocaleDateString("en-US", { month: "short", day: "numeric" })}`;
    }
    return "Add dates";
  };

  const formatGuests = () => {
    const total = guests.adults + guests.children;
    if (total === 0) return "Add guests";
    return `${total} guest${total > 1 ? "s" : ""}`;
  };

  // Calculate pill position based on active section
  const positions = {
    location: "translateX(0%)",
    date: "translateX(100%)",
    guests: "translateX(200%)"
  };

  return (
    <div ref={searchBarRef} className="relative w-full max-w-4xl mx-auto">
      {/* Search Bar - Fixed Height */}
      <div className={`relative flex items-center w-full h-16 border rounded-full transition-all duration-200 ${
        activePopup 
          ? "bg-[#EBEBEB] border-[#EBEBEB] shadow-lg" 
          : "bg-white border-gray-300 shadow-sm hover:shadow-md"
      }`}>
        
        {/* Container for the three sections with sliding pill */}
        <div className="relative flex items-center flex-1 h-full overflow-hidden">
          {/* Sliding White Pill Indicator */}
          {activePopup && (
            <div 
              className="absolute top-2 left-2 bottom-2 w-[calc(33.333%-8px)] bg-white rounded-full shadow-lg transition-all duration-300 ease-in-out"
              style={{ transform: positions[activePopup] }}
            />
          )}

          {/* Where */}
          <button
            onClick={() => setActivePopup(activePopup === "location" ? null : "location")}
            className={`relative z-10 flex flex-col flex-1 justify-center px-8 h-full transition-colors duration-200 ${
              !activePopup && "hover:bg-gray-50 rounded-l-full"
            }`}
          >
            <span className="text-xs font-semibold text-gray-900 text-left">Where</span>
            <span className={`text-sm truncate text-left ${
              location ? "text-gray-900 font-medium" : "text-gray-500"
            }`}>
              {location || "Search destinations"}
            </span>
          </button>

          {/* Divider */}
          {!activePopup && <div className="h-8 w-px bg-gray-300" />}

          {/* When */}
          <button
            onClick={() => setActivePopup(activePopup === "date" ? null : "date")}
            className={`relative z-10 flex flex-col flex-1 justify-center px-6 h-full transition-colors duration-200 ${
              !activePopup && "hover:bg-gray-50"
            }`}
          >
            <span className="text-xs font-semibold text-gray-900 text-left">When</span>
            <span className={`text-sm truncate text-left ${
              (dateRange.checkIn || dateRange.checkOut) ? "text-gray-900 font-medium" : "text-gray-500"
            }`}>
              {formatDateRange()}
            </span>
          </button>

          {/* Divider */}
          {!activePopup && <div className="h-8 w-px bg-gray-300" />}

          {/* Who */}
          <button
            onClick={() => setActivePopup(activePopup === "guests" ? null : "guests")}
            className={`relative z-10 flex flex-col flex-1 justify-center px-6 h-full transition-colors duration-200 ${
              !activePopup && "hover:bg-gray-50 rounded-r-full"
            }`}
          >
            <span className="text-xs font-semibold text-gray-900 text-left">Who</span>
            <span className={`text-sm truncate text-left ${
              (guests.adults + guests.children) > 0 ? "text-gray-900 font-medium" : "text-gray-500"
            }`}>
              {formatGuests()}
            </span>
          </button>
        </div>

        {/* Search Button - Outside the three sections */}
        <button className="relative z-10 bg-rose-500 p-3 mr-2 rounded-full hover:bg-rose-600 transition-all duration-200 flex items-center justify-center flex-shrink-0">
          <svg
            className="h-4 w-4 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          {activePopup && (
            <span className="ml-2 text-white font-semibold text-sm whitespace-nowrap">Search</span>
          )}
        </button>
      </div>

      {/* Popups - Absolutely Positioned Below Search Bar */}
      {activePopup === "location" && (
        <LocationPopup location={location} setLocation={setLocation} />
      )}
      
      {activePopup === "date" && (
        <DatePopup dateRange={dateRange} setDateRange={setDateRange} />
      )}
      
      {activePopup === "guests" && (
        <GuestPopup guests={guests} setGuests={setGuests} />
      )}
    </div>
  );
};

export default SearchBarWithPopup;
