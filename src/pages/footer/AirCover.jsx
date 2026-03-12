import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const AirCover = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative h-[500px] mt-20">
        <img 
          src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1600&q=80" 
          alt="AirCover protection" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <h1 className="text-5xl font-semibold text-white mb-4">AirCover</h1>
          <p className="text-2xl text-white/90">Comprehensive protection for every booking</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Protection Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="relative h-96 rounded-2xl overflow-hidden group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&q=80" 
              alt="Booking Protection" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h2 className="text-2xl font-semibold mb-3">Booking Protection</h2>
              <p className="text-sm opacity-90">Get a full refund if your Host cancels within 30 days of check-in</p>
            </div>
          </div>
          
          <div className="relative h-96 rounded-2xl overflow-hidden group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=600&q=80" 
              alt="Check-in Guarantee" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h2 className="text-2xl font-semibold mb-3">Check-in Guarantee</h2>
              <p className="text-sm opacity-90">If you can't check in, we'll find you a similar or better home</p>
            </div>
          </div>
          
          <div className="relative h-96 rounded-2xl overflow-hidden group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&q=80" 
              alt="24/7 Support" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h2 className="text-2xl font-semibold mb-3">24/7 Support</h2>
              <p className="text-sm opacity-90">Get help anytime with our global customer service team</p>
            </div>
          </div>
        </div>

        {/* What's Covered Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-semibold mb-8">What's covered</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl">
            <div className="p-8 border-2 border-gray-200 rounded-2xl hover:border-pink-500 hover:shadow-lg transition-all">
              <h3 className="text-xl font-semibold mb-3">Booking protection guarantee</h3>
              <p className="text-gray-600">In the unlikely event that a Host needs to cancel your booking within 30 days of check-in, we'll find you a similar or better home or we'll refund you.</p>
            </div>

            <div className="p-8 border-2 border-gray-200 rounded-2xl hover:border-pink-500 hover:shadow-lg transition-all">
              <h3 className="text-xl font-semibold mb-3">Check-in guarantee</h3>
              <p className="text-gray-600">If you can't check into your home and your Host cannot resolve the issue, we'll find you a similar or better home for the length of your original stay or we'll refund you.</p>
            </div>

            <div className="p-8 border-2 border-gray-200 rounded-2xl hover:border-pink-500 hover:shadow-lg transition-all">
              <h3 className="text-xl font-semibold mb-3">Get-what-you-booked guarantee</h3>
              <p className="text-gray-600">If at any time during your stay you find your listing isn't as advertised, you'll have three days to report it and we'll find you a similar or better home or we'll refund you.</p>
            </div>

            <div className="p-8 border-2 border-gray-200 rounded-2xl hover:border-pink-500 hover:shadow-lg transition-all">
              <h3 className="text-xl font-semibold mb-3">24-hour safety line</h3>
              <p className="text-gray-600">If you ever feel unsafe, our app provides one-tap access to specially-trained safety agents, day or night.</p>
            </div>

            <div className="p-8 border-2 border-gray-200 rounded-2xl hover:border-pink-500 hover:shadow-lg transition-all md:col-span-2">
              <h3 className="text-xl font-semibold mb-3">Rebooking and refund policy</h3>
              <p className="text-gray-600">If you need to cancel, you can do so within 48 hours of booking for a full refund, as long as the reservation is at least 14 days away. After that, cancellation policies set by Hosts apply.</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-pink-50 to-red-50 rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-semibold mb-4">Every booking includes AirCover</h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Travel with confidence knowing you're protected at every step of your journey.
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-lg hover:from-pink-600 hover:to-red-600 transition-all font-semibold text-lg">
            Learn more
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AirCover;
