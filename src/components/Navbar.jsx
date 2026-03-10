import { useState } from "react";
import { Button } from "./ui/button";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("homes");

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-[2520px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Main Navbar */}
        <div className="flex items-center justify-between h-20">
          {/* Left: Logo */}
          <div className="flex-shrink-0">
            <a href="/" className="flex items-center gap-2">
              <img 
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7RtiAMKTwBe7WLLasZ1w7M7W9LD3PQF_p4g&s" 
                alt="Airbnb Logo" 
                className="h-25 w-auto object-contain"
              />
            </a>
          </div>

          {/* Center: Navigation Tabs (Desktop) */}
          <div className="hidden md:flex items-center gap-6 absolute left-1/2 transform -translate-x-1/2">
            <button
              onClick={() => setActiveTab("homes")}
              className={`flex items-center gap-2 px-3 py-2.5 text-sm font-semibold transition-all relative hover:scale-105 ${
                activeTab === "homes" ? "text-gray-900" : "text-gray-500 hover:text-gray-900"
              }`}
            >
              <img 
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpwhCz5H_rfR54IqWI9UP07H19DKjUWaJn5Q&s" 
                alt="Homes" 
                className="w-10 h-10 object-contain transition-transform hover:scale-110"
              />
              Homes
              {activeTab === "homes" && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900" />
              )}
            </button>

            <button
              onClick={() => setActiveTab("experiences")}
              className={`flex items-center gap-2 px-3 py-2.5 text-sm font-semibold transition-all relative hover:scale-105 ${
                activeTab === "experiences" ? "text-gray-900" : "text-gray-500 hover:text-gray-900"
              }`}
            >
              <img 
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJTWgTyR-TVF_Nmpqetaq_Uxlyob1_M9eO_w&s" 
                alt="Experiences" 
                className="w-10 h-10 object-contain transition-transform hover:scale-110"
              />
              Experiences
              <span className="bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                NEW
              </span>
              {activeTab === "experiences" && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900" />
              )}
            </button>

            <button
              onClick={() => setActiveTab("services")}
              className={`flex items-center gap-2 px-3 py-2.5 text-sm font-semibold transition-all relative hover:scale-105 ${
                activeTab === "services" ? "text-gray-900" : "text-gray-500 hover:text-gray-900"
              }`}
            >
              <img 
                src="https://www.shutterstock.com/image-vector/classic-restaurant-serving-cloche-icon-600w-2708870087.jpg" 
                alt="Services" 
                className="w-10 h-10 object-contain transition-transform hover:scale-110"
              />
              Services
              <span className="bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                NEW
              </span>
              {activeTab === "services" && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900" />
              )}
            </button>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2">
            {/* Become a host */}
            <a
              href="#"
              className="hidden lg:block text-sm font-semibold text-gray-800 hover:bg-gray-50 px-3 py-2 rounded-full transition-colors whitespace-nowrap"
            >
              Become a host
            </a>

            {/* Globe icon */}
            <Button
              variant="ghost"
              size="icon"
              className="hidden sm:flex rounded-full hover:bg-gray-100 transition-colors h-10 w-10 "
              aria-label="Language and currency"
            >
              <svg
                className="h-10 w-10 text-gray-700"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </Button>

            {/* User menu */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex items-center gap-3 border border-gray-300 rounded-full pl-2 pr-2 py-1.5 hover:shadow-md transition-shadow"
              aria-label="User menu"
            >
              <svg
                className="h-4 w-4 text-gray-700"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Search Bar Section */}
        <div className="py-6 mb-10">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center w-full bg-white border border-gray-200 rounded-full shadow-md hover:shadow-lg transition-shadow duration-200 cursor-pointer">

              {/* Where */}
              <div className="flex flex-col flex-1 h-full justify-center px-8 py-3 hover:bg-gray-100 transition-colors duration-200 rounded-l-full">
                <span className="text-xs font-semibold text-gray-900">Where</span>
                <span className="text-sm text-gray-500 truncate">Search destinations</span>
              </div>

              {/* Divider */}
              <div className="h-10 w-px bg-gray-200 hidden sm:block" />

              {/* When */}
              <div className="flex flex-col flex-1 h-full justify-center px-4 py-3 hover:bg-gray-100 transition-colors duration-200 hidden sm:flex">
                <span className="text-xs font-semibold text-gray-900">When</span>
                <span className="text-sm text-gray-500 truncate">Add dates</span>
              </div>

              {/* Divider */}
              <div className="h-10 w-px bg-gray-200 hidden sm:block" />

              {/* Who */}
              <div className="flex flex-col flex-1 h-full justify-center px-4 py-3 hover:bg-gray-100 transition-colors duration-200 hidden sm:flex rounded-r-full">
                <span className="text-xs font-semibold text-gray-900">Who</span>
                <span className="text-sm text-gray-500 truncate">Add guests</span>
              </div>

              {/* Search Icon */}
              <div className="bg-rose-500 p-3 mr-3 p rounded-full ml-3 hover:bg-rose-600 transition-colors duration-200 flex items-center justify-center">
                <svg
                  className="h-5 w-5 text-white"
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
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="absolute right-4 top-20 mt-2 w-64 max-h-96 bg-white rounded-lg shadow-xl overflow-y-auto divide-y divide-gray-200 z-50 scroll-smooth">
          
          {/* Help Center */}
          <a
            href="#"
            className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Help Center
          </a>

          {/* Become a host */}
          <a href="#" className="block px-4 py-3 hover:bg-gray-50 transition-colors">
            <div className="text-sm font-medium text-gray-900">Become a host</div>
            <div className="text-xs text-gray-500 mt-1">
              It's easy to start hosting and earn extra income.
            </div>
          </a>

          {/* Refer a Host */}
          <a
            href="#"
            className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Refer a Host
          </a>

          {/* Find a co-host */}
          <a
            href="#"
            className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Find a co-host
          </a>

          {/* Gift cards */}
          <a
            href="#"
            className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Gift cards
          </a>

          {/* Log in or sign up */}
          <a
            href="#"
            className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Log in or sign up
          </a>

        </div>
      )}
    </nav>
  );
};

export default Navbar;
