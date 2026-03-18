import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import LocationPopup from "./LocationPopup";
import DatePopup from "./DatePopup";
import GuestPopup from "./GuestPopup";
import LanguagePopup from "./LanguagePopup";
import LoginModal from "./LoginModal";
import AirLogo from "../assets/Airbnb-Logo.png"
import { Link } from "react-router-dom";
import HomeIcon from "../assets/images-removebg-preview.png"
import ServiceIcon from "../assets/images__1_-removebg-preview.png"

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("homes");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeSearch, setActiveSearch] = useState(null);
  const [isLanguagePopupOpen, setIsLanguagePopupOpen] = useState(false);
  const [location, setLocation] = useState("");
  const [dateRange, setDateRange] = useState({ checkIn: null, checkOut: null });
  const [guests, setGuests] = useState({ adults: 0, children: 0, infants: 0, pets: 0 });
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);
  const [mobileActiveTab, setMobileActiveTab] = useState("search");
  
  const navigate = useNavigate();
  const searchRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
        setIsExpanded(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Click outside detection
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setActiveSearch(null);
      }
    };

    if (activeSearch) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [activeSearch]);

  const positions = {
    where: "translateX(0%)",
    when: "translateX(100%)",
    who: "translateX(200%)"
  };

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

  const handleCompactTabClick = (tab) => {
    setIsExpanded(true);
    setActiveSearch(tab);
  };

  return (
    <>
      {/* Desktop Navbar */}
      <nav className="hidden md:block sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-[2520px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Main Navbar - Fixed Height */}
        <div className="flex items-center justify-between h-20">
          {/* Left: Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center gap-2">
              <img 
                src={AirLogo}
                alt="Airbnb Logo" 
                className="h-25 w-auto object-contain"
              />
            </Link>
          </div>

          {/* Center: Search Bar or Navigation Tabs */}
          <div className="hidden md:flex items-center absolute left-1/2 transform -translate-x-1/2">
            {isScrolled && !isExpanded ? (
              /* Compact Search Tabs - 3 sections */
              <button 
                className="flex items-center gap-3 px-4 py-2.5 border border-gray-300 rounded-full shadow-sm hover:shadow-md transition-all duration-300 bg-white"
                onClick={() => handleCompactTabClick("where")}
              >
                <span className="text-sm font-semibold text-gray-900">Anywhere</span>
                <div className="h-6 w-px bg-gray-300" />
                <span className="text-sm font-semibold text-gray-900">Any week</span>
                <div className="h-6 w-px bg-gray-300" />
                <span className="text-sm text-gray-500">Add guests</span>
                <div className="bg-rose-500 p-2 rounded-full ml-2">
                  <svg className="h-3 w-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </button>
            ) : !isScrolled ? (
              /* Navigation Tabs */
              <div className="flex items-center gap-6 transition-all duration-300 ease-in-out">
                <button
                  onClick={() => { setActiveTab("homes"); navigate("/"); }}
                  className={`flex items-center gap-2 px-3 py-2.5 text-sm font-semibold relative ${
                    activeTab === "homes" ? "text-gray-900" : "text-gray-500 hover:text-gray-900"
                  }`}
                >
                  <img 
                    src={HomeIcon}
                    alt="Homes" 
                    className="w-10 h-10 object-contain transition-transform hover:scale-150"
                  />
                  Homes
                  {activeTab === "homes" && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900" />
                  )}
                </button>

                <button
                  onClick={() => { setActiveTab("experiences"); navigate("/experiences"); }}
                  className={`flex items-center gap-2 px-3 py-2.5 text-sm font-semibold relative ${
                    activeTab === "experiences" ? "text-gray-900" : "text-gray-500 hover:text-gray-900"
                  }`}
                >
                  <div className="relative inline-block">
                    <img 
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJTWgTyR-TVF_Nmpqetaq_Uxlyob1_M9eO_w&s" 
                      alt="Experiences" 
                      className="w-10 h-10 object-contain transition-transform hover:scale-110"
                    />
                    <span className="absolute -top-2 -right-10 bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded whitespace-nowrap">NEW</span>
                  </div>
                  Experiences
                  {activeTab === "experiences" && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900" />
                  )}
                </button>

                <button
                  onClick={() => { setActiveTab("services"); navigate("/services"); }}
                  className={`flex items-center gap-2 px-3 py-2.5 text-sm font-semibold relative ${
                    activeTab === "services" ? "text-gray-900" : "text-gray-500 hover:text-gray-900"
                  }`}
                >
                  <div className="relative inline-block">
                    <img 
                      src={ServiceIcon} 
                      alt="Services" 
                      className="w-15 h-15 object-contain transition-transform hover:scale-130"
                    />
                    <span className="absolute -top-2 -right-10 bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded whitespace-nowrap">NEW</span>
                  </div>
                  Services
                  {activeTab === "services" && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900" />
                  )}
                </button>
              </div>
            ) : null}
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2">
            <a href="#" onClick={(e) => { e.preventDefault(); navigate("/login"); }} className="hidden lg:block text-sm font-semibold text-gray-800 hover:bg-gray-50 px-3 py-2 rounded-full transition-colors whitespace-nowrap cursor-pointer">
              Become a host
            </a>

            <Button 
              variant="ghost" 
              size="icon" 
              className="hidden sm:flex rounded-full hover:bg-gray-100 transition-colors h-10 w-10" 
              aria-label="Language and currency"
              onClick={() => setIsLanguagePopupOpen(true)}
            >
              <svg className="h-10 w-10 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </Button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex items-center gap-3 border border-gray-300 rounded-full pl-2 pr-2 py-1.5 hover:shadow-md transition-shadow"
              aria-label="User menu"
            >
              <svg className="h-4 w-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Large Search Bar Section - Shows at top OR when expanded after scroll */}
        <div className={`transition-all duration-500 ease-in-out ${
          !isScrolled || isExpanded
            ? 'max-h-[800px] opacity-100 scale-100 translate-y-0' 
            : 'max-h-0 opacity-0 scale-95 -translate-y-4'
        }`}>
          <div className="py-6 mb-10">
            <div className="max-w-4xl mx-auto" ref={searchRef}>
              {/* Large Search Bar */}
              <div className={`relative flex items-center w-full h-16 border rounded-full transition-all duration-300 ${
                activeSearch 
                  ? "bg-[#EBEBEB] border-[#EBEBEB] shadow-lg" 
                  : "bg-white border-gray-300 shadow-sm hover:shadow-md"
              }`}>
                
                {/* Container for the three sections with sliding pill */}
                <div className="relative flex items-center flex-1 h-full overflow-hidden">
                  {/* Sliding White Pill Indicator */}
                  {activeSearch && (
                    <div 
                      className="absolute top-2 left-2 bottom-2 w-[calc(33.333%-8px)] bg-white rounded-full shadow-lg transition-all duration-300 ease-in-out"
                      style={{ transform: positions[activeSearch] }}
                    />
                  )}

                  {/* Where */}
                  <button
                    onClick={() => setActiveSearch(activeSearch === "where" ? null : "where")}
                    className={`relative z-10 flex flex-col flex-1 justify-center px-8 h-full transition-colors duration-200 ${
                      !activeSearch && "hover:bg-gray-50 rounded-l-full"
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
                  {!activeSearch && <div className="h-8 w-px bg-gray-300" />}

                  {/* When */}
                  <button
                    onClick={() => setActiveSearch(activeSearch === "when" ? null : "when")}
                    className={`relative z-10 flex flex-col flex-1 justify-center px-6 h-full transition-colors duration-200 ${
                      !activeSearch && "hover:bg-gray-50"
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
                  {!activeSearch && <div className="h-8 w-px bg-gray-300" />}

                  {/* Who */}
                  <button
                    onClick={() => setActiveSearch(activeSearch === "who" ? null : "who")}
                    className={`relative z-10 flex flex-col flex-1 justify-center px-6 h-full transition-colors duration-200 ${
                      !activeSearch && "hover:bg-gray-50 rounded-r-full"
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

                {/* Search Button */}
                <button className="relative z-10 bg-rose-500 p-3 mr-2 rounded-full hover:bg-rose-600 transition-all duration-200 flex items-center justify-center flex-shrink-0">
                  <svg className="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  {activeSearch && (
                    <span className="ml-2 text-white font-semibold text-sm whitespace-nowrap">Search</span>
                  )}
                </button>
              </div>

              {/* Popups - Positioned below search bar */}
              {activeSearch === "where" && (
                <div className="animate-fadeIn">
                  <LocationPopup location={location} setLocation={setLocation} />
                </div>
              )}
              
              {activeSearch === "when" && (
                <div className="animate-fadeIn">
                  <DatePopup dateRange={dateRange} setDateRange={setDateRange} />
                </div>
              )}
              
              {activeSearch === "who" && (
                <div className="animate-fadeIn">
                  <GuestPopup guests={guests} setGuests={setGuests} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="absolute right-4 top-20 mt-2 w-64 max-h-96 bg-white rounded-lg shadow-xl overflow-y-auto divide-y divide-gray-200 z-50 scroll-smooth">
          <a href="#" className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors">Help Center</a>
          <a href="#" className="block px-4 py-3 hover:bg-gray-50 transition-colors">
            <div className="text-sm font-medium text-gray-900">Become a host</div>
            <div className="text-xs text-gray-500 mt-1">It's easy to start hosting and earn extra income.</div>
          </a>
          <a href="#" className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors">Refer a Host</a>
          <a href="#" className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors">Find a co-host</a>
          <a href="#" className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors">Gift cards</a>
          <a href="#" className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors">Log in or sign up</a>
        </div>
      )}

      {/* Language Popup */}
      <LanguagePopup isOpen={isLanguagePopupOpen} onClose={() => setIsLanguagePopupOpen(false)} />
    </nav>

    {/* Mobile Navbar */}
    <nav className="md:hidden sticky top-0 z-50 bg-white">
      {/* Top Section with Search Bar */}
      <div className="px-4 pt-4 pb-3">
        {/* Search Bar */}
        <button className="w-full bg-white border border-gray-300 rounded-full px-4 py-3 shadow-md flex items-center gap-3 hover:shadow-lg transition-shadow">
          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <span className="text-gray-900 font-medium">Start your search</span>
        </button>
      </div>

      {/* Main Tabs Section - Homes, Experiences, Services */}
      <div className="flex items-center justify-around px-4 pb-3 border-b border-gray-200">
        {/* Homes */}
        <button 
          onClick={() => { setActiveTab("homes"); navigate("/"); }}
          className={`flex flex-col items-center gap-2 py-2 border-b-2 transition-all ${
            activeTab === "homes" ? "border-gray-900" : "border-transparent"
          }`}
        >
          <img 
            src={HomeIcon} 
            alt="Homes" 
            className="w-7 h-7 object-contain"
          />
          <span className={`text-xs font-medium ${
            activeTab === "homes" ? "text-gray-900 font-semibold" : "text-gray-600"
          }`}>
            Homes
          </span>
        </button>

        {/* Experiences */}
        <button 
          onClick={() => { setActiveTab("experiences"); navigate("/experiences"); }}
          className={`flex flex-col items-center gap-2 py-2 relative border-b-2 transition-all ${
            activeTab === "experiences" ? "border-gray-900" : "border-transparent"
          }`}
        >
          <div className="relative inline-block">
            <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJTWgTyR-TVF_Nmpqetaq_Uxlyob1_M9eO_w&s" 
              alt="Experiences" 
              className="w-7 h-7 object-contain"
            />
            <span className="absolute -top-2 -right-8 bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded whitespace-nowrap">NEW</span>
          </div>
          <span className={`text-xs font-medium ${
            activeTab === "experiences" ? "text-gray-900 font-semibold" : "text-gray-600"
          }`}>
            Experiences
          </span>
        </button>

        {/* Services */}
        <button 
          onClick={() => { setActiveTab("services"); navigate("/services"); }}
          className={`flex flex-col items-center gap-2 py-2 relative border-b-2 transition-all ${
            activeTab === "services" ? "border-gray-900" : "border-transparent"
          }`}
        >
          <div className="relative inline-block">
            <img 
              src={ServiceIcon}
              alt="Services" 
              className="w-7 h-7 object-contain"
            />
            <span className="absolute -top-2 -right-8 bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded whitespace-nowrap">NEW</span>
          </div>
          <span className={`text-xs font-medium ${
            activeTab === "services" ? "text-gray-900 font-semibold" : "text-gray-600"
          }`}>
            Services
          </span>
        </button>
      </div>
    </nav>

    {/* Mobile Bottom Navigation */}
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <div className="flex items-center justify-around py-3">
        {/* Search */}
        <button
          className="flex flex-col items-center gap-1"
          onClick={() => {
            setMobileActiveTab("search");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <svg className={`w-6 h-6 ${mobileActiveTab === "search" ? "text-rose-500" : "text-gray-500"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <span className={`text-[10px] font-medium ${mobileActiveTab === "search" ? "text-rose-500" : "text-gray-500"}`}>Search</span>
        </button>

        {/* Favorites */}
        <button
          className="flex flex-col items-center gap-1"
          onClick={() => { setMobileActiveTab("favorites"); setShowFavorites(true); }}
        >
          <svg className={`w-6 h-6 ${mobileActiveTab === "favorites" ? "text-rose-500" : "text-gray-500"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <span className={`text-[10px] font-medium ${mobileActiveTab === "favorites" ? "text-rose-500" : "text-gray-500"}`}>Favorites</span>
        </button>

        {/* Profile */}
        <button
          className="flex flex-col items-center gap-1"
          onClick={() => { setMobileActiveTab("profile"); setShowLoginModal(true); }}
        >
          <svg className={`w-6 h-6 ${mobileActiveTab === "profile" ? "text-rose-500" : "text-gray-500"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <span className={`text-[10px] font-medium ${mobileActiveTab === "profile" ? "text-rose-500" : "text-gray-500"}`}>Profile</span>
        </button>
      </div>
    </div>

    {/* Favorites bottom sheet */}
    {showFavorites && (
      <div className="md:hidden fixed inset-0 z-[90] flex flex-col justify-end" onClick={() => { setShowFavorites(false); setMobileActiveTab("search"); }}>
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative bg-white rounded-t-3xl p-6 pb-10" onClick={(e) => e.stopPropagation()}>
          <div className="w-10 h-1 bg-gray-300 rounded-full mx-auto mb-5" />
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Favorites</h2>
          <div className="flex flex-col items-center text-center py-8 gap-3">
            <svg className="w-14 h-14 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <p className="text-gray-900 font-semibold">Log in to view your favorites</p>
            <p className="text-sm text-gray-500">You can create, view, or edit wishlists once you've logged in.</p>
            <button
              onClick={() => { setShowFavorites(false); setShowLoginModal(true); }}
              className="mt-2 bg-rose-500 hover:bg-rose-600 text-white font-semibold px-8 py-3 rounded-xl transition-colors text-sm"
            >
              Log in
            </button>
          </div>
        </div>
      </div>
    )}

    <LoginModal isOpen={showLoginModal} onClose={() => { setShowLoginModal(false); setMobileActiveTab("search"); }} />
    </>
  );
};

export default Navbar;
