import { useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const HelpCenter = () => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-gray-50 to-white pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-semibold mb-6">Hi, how can we help?</h1>
          
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search how-tos and more"
              className="w-full px-6 py-4 pr-12 border-2 border-gray-300 rounded-full focus:outline-none focus:border-gray-900 text-lg"
            />
            <button className="absolute right-4 top-1/2 transform -translate-y-1/2">
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Tabs Section */}
        <div className="flex gap-8 border-b border-gray-200 mb-8">
          <button className="pb-3 border-b-2 border-gray-900 font-semibold">Guest</button>
          <button className="pb-3 text-gray-600 hover:text-gray-900">Home host</button>
          <button className="pb-3 text-gray-600 hover:text-gray-900">Experience host</button>
          <button className="pb-3 text-gray-600 hover:text-gray-900">Service animal</button>
          <button className="pb-3 text-gray-600 hover:text-gray-900">Travel admin</button>
        </div>

        {/* Guides for Getting Started */}
        <h2 className="text-2xl font-semibold mb-6">Guides for getting started</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 max-w-3xl">
          <div className="relative h-48 rounded-xl overflow-hidden group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=500&q=80" 
              alt="Getting started" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
              <h3 className="text-lg font-semibold">Getting started on Airbnb</h3>
            </div>
          </div>

          <div className="relative h-48 rounded-xl overflow-hidden group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=500&q=80" 
              alt="Booking basics" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
              <h3 className="text-lg font-semibold">Learn booking basics</h3>
            </div>
          </div>
        </div>

        {/* Popular Articles */}
        <h2 className="text-2xl font-semibold mb-6">Popular articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="p-6 border border-gray-200 rounded-xl hover:shadow-lg transition-shadow cursor-pointer">
            <h3 className="font-semibold mb-2">Payment methods accepted</h3>
            <p className="text-sm text-gray-600">We support different payment methods depending on the country your payment...</p>
          </div>
          
          <div className="p-6 border border-gray-200 rounded-xl hover:shadow-lg transition-shadow cursor-pointer">
            <h3 className="font-semibold mb-2">Managing your payment methods</h3>
            <p className="text-sm text-gray-600">Find out how to manage your payment methods.</p>
          </div>
          
          <div className="p-6 border border-gray-200 rounded-xl hover:shadow-lg transition-shadow cursor-pointer">
            <h3 className="font-semibold mb-2">When you'll be charged</h3>
            <p className="text-sm text-gray-600">Timing differs by the type of booking you're making, how you're paying, and the location...</p>
          </div>
        </div>

        {/* All Topics Section */}
        <h2 className="text-2xl font-semibold mb-6">All topics</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div>
            <h3 className="font-semibold mb-4">Getting started</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="hover:underline cursor-pointer">How to book</li>
              <li className="hover:underline cursor-pointer">Canceling a reservation</li>
              <li className="hover:underline cursor-pointer">Changing a reservation</li>
              <li className="hover:underline cursor-pointer">Finding your confirmation code</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Your reservation</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="hover:underline cursor-pointer">Checking in and out</li>
              <li className="hover:underline cursor-pointer">House rules</li>
              <li className="hover:underline cursor-pointer">Amenities and services</li>
              <li className="hover:underline cursor-pointer">Contacting your host</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Your account</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="hover:underline cursor-pointer">Account settings</li>
              <li className="hover:underline cursor-pointer">Verifying your identity</li>
              <li className="hover:underline cursor-pointer">Reviews</li>
              <li className="hover:underline cursor-pointer">Referrals and credits</li>
            </ul>
          </div>
        </div>

        {/* Explore More Section */}
        <h2 className="text-2xl font-semibold mb-6">Explore more</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 max-w-4xl">
          {/* Community Policies Card */}
          <div className="relative h-72 rounded-xl overflow-hidden group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=500&q=80" 
              alt="Community policies" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
              <h3 className="text-lg font-semibold mb-1">Our community policies</h3>
              <p className="text-xs opacity-90">How we build a foundation of trust.</p>
            </div>
          </div>

          {/* Safety Tips Card */}
          <div className="relative h-72 rounded-xl overflow-hidden group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=500&q=80" 
              alt="Safety tips" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
              <h3 className="text-lg font-semibold mb-1">Safety tips and guidelines</h3>
              <p className="text-xs opacity-90">Resources to help travelers stay safe.</p>
            </div>
          </div>
        </div>

        {/* Need to Get in Touch */}
        <div className="bg-gray-50 rounded-xl p-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold mb-4">Need to get in touch?</h2>
            <p className="text-gray-600 mb-6">We'll start with some questions and get you to the right place.</p>
            <button className="px-6 py-3 border-2 border-gray-900 text-gray-900 rounded-lg hover:bg-gray-900 hover:text-white transition-colors font-semibold">
              Contact us
            </button>
            <p className="mt-4 text-sm text-gray-600">
              You can also <a href="#" className="underline font-semibold">give us feedback</a>.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default HelpCenter;
