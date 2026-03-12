import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import LoginModal from "../components/LoginModal";

const BookingPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { listing, checkInDate, checkOutDate, guests } = location.state || {};

  const [paymentMethod, setPaymentMethod] = useState("full");
  const [showLoginModal, setShowLoginModal] = useState(false);

  if (!listing) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>No booking information found</p>
      </div>
    );
  }

  const formatDate = (date) => {
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return new Date(date).toLocaleDateString('en-US', options);
  };

  const formatDateRange = (start, end) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const options = { month: 'short', day: 'numeric' };
    return `${startDate.toLocaleDateString('en-US', options)} – ${endDate.toLocaleDateString('en-US', options)}, ${endDate.getFullYear()}`;
  };

  const calculateNights = () => {
    if (!checkInDate || !checkOutDate) return 0;
    return Math.ceil((new Date(checkOutDate) - new Date(checkInDate)) / (1000 * 60 * 60 * 24));
  };

  const nights = calculateNights();
  const subtotal = listing.price * nights;
  const taxes = Math.round(subtotal * 0.14); // 14% tax
  const totalPrice = subtotal + taxes;

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="max-w-[1120px] mx-auto px-6 sm:px-10 lg:px-20 py-8 mt-20">
        {/* Back button and title */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-3xl font-semibold">Confirm and pay</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Column - Booking Form */}
          <div className="space-y-8">
            {/* Payment Options */}
            <div className="pb-8">
              <h2 className="text-xl font-semibold mb-6">1. Choose when to pay</h2>
              
              <div className="space-y-3">
                <label className="flex items-start gap-4 p-4 border-2 border-gray-900 rounded-xl cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="full"
                    checked={paymentMethod === "full"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mt-1 w-5 h-5"
                  />
                  <div className="flex-1">
                    <div className="font-medium">Pay ${totalPrice.toFixed(2)} now</div>
                  </div>
                </label>

                <label className="flex items-start gap-4 p-4 border-2 border-gray-300 rounded-xl cursor-pointer hover:border-gray-900 transition-colors">
                  <input
                    type="radio"
                    name="payment"
                    value="partial"
                    checked={paymentMethod === "partial"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mt-1 w-5 h-5"
                  />
                  <div className="flex-1">
                    <div className="font-medium mb-1">Pay part now, part later</div>
                    <div className="text-sm text-gray-600">
                      ${(totalPrice / 2).toFixed(2)} now, ${(totalPrice / 2).toFixed(2)} charged on Mar 26. No extra fees. <button className="font-semibold underline">More info</button>
                    </div>
                  </div>
                </label>
              </div>

              <button 
                onClick={() => setShowLoginModal(true)}
                className="w-full mt-6 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold py-3 rounded-lg hover:from-rose-600 hover:to-pink-600 transition-all"
              >
                Continue
              </button>
            </div>

            {/* Payment Method */}
            <div className="pb-8">
              <h2 className="text-xl font-semibold mb-2">2. Add a payment method</h2>
            </div>

            {/* Review Reservation */}
            <div className="pb-8">
              <h2 className="text-xl font-semibold mb-2">3. Review your reservation</h2>
            </div>
          </div>

          {/* Right Column - Booking Summary */}
          <div>
            <div className="border border-gray-300 rounded-xl p-6 sticky top-24">
              {/* Property Info */}
              <div className="flex gap-4 mb-6 pb-6 border-b border-gray-200">
                <img
                  src={listing.image}
                  alt={listing.title}
                  className="w-28 h-28 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-semibold mb-1 text-base">{listing.title}</h3>
                  <div className="flex items-center gap-1 mb-2">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-xs font-semibold">{listing.rating}</span>
                    <span className="text-xs text-gray-600">({listing.reviews})</span>
                    {listing.isSuperhost && (
                      <>
                        <span className="text-xs text-gray-400 mx-1">·</span>
                        <span className="text-xs text-gray-600">Guest favorite</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Free Cancellation */}
              <div className="mb-6 pb-6 border-b border-gray-200">
                <h3 className="font-semibold mb-2">Free cancellation</h3>
                <p className="text-sm text-gray-600">
                  Cancel within 24 hours for a full refund. <button className="font-semibold underline">Full policy</button>
                </p>
              </div>

              {/* Trip Details */}
              <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-base mb-1">Dates</h3>
                    <p className="text-sm text-gray-600">{formatDateRange(checkInDate, checkOutDate)}</p>
                  </div>
                  <button className="text-sm font-semibold underline">Change</button>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-base mb-1">Guests</h3>
                    <p className="text-sm text-gray-600">{guests} {guests === 1 ? 'adult' : 'adults'}</p>
                  </div>
                  <button className="text-sm font-semibold underline">Change</button>
                </div>
              </div>

              {/* Price Details */}
              <div className="space-y-4 mb-6">
                <h3 className="font-semibold text-base">Price details</h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="underline">{nights} {nights === 1 ? 'night' : 'nights'} x ${listing.price}</span>
                    <div className="text-right">
                      <div className="line-through text-gray-500 text-xs">${(subtotal * 1.2).toFixed(2)}</div>
                      <div>${subtotal.toFixed(2)}</div>
                    </div>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="underline">Taxes</span>
                    <span>${taxes.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between font-semibold text-base pt-4 border-t border-gray-200 mb-3">
                <span>Total USD</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              
              <button className="text-sm font-semibold underline mb-6">Price breakdown</button>

              {/* Price below average badge */}
              <div className="p-3 bg-green-50 rounded-lg flex items-center gap-2">
                <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-medium text-gray-900">Price is below the 60-day average</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />

      {/* Login Modal */}
      <LoginModal 
        isOpen={showLoginModal} 
        onClose={() => setShowLoginModal(false)} 
      />
    </div>
  );
};

export default BookingPage;
