import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import LoginModal from "../components/LoginModal";

const BookingPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { listing, checkInDate, checkOutDate, guests } = location.state || {};
  const [payNow, setPayNow] = useState(true);
  const [showLoginModal, setShowLoginModal] = useState(false);

  if (!listing) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">No booking information found.</p>
      </div>
    );
  }

  const formatDateRange = (start, end) => {
    const s = new Date(start);
    const e = new Date(end);
    const opts = { month: "short", day: "numeric" };
    return `${s.toLocaleDateString("en-US", opts)} - ${e.toLocaleDateString("en-US", opts)}, ${e.getFullYear()}`;
  };

  const nights = checkInDate && checkOutDate
    ? Math.ceil((new Date(checkOutDate) - new Date(checkInDate)) / (1000 * 60 * 60 * 24))
    : 2;

  const cleaningFee = 50;
  const serviceFee = 146;
  const totalPrice = listing.price * nights + cleaningFee + serviceFee;

  const payLaterDate = checkInDate
    ? new Date(new Date(checkInDate).getTime() - 7 * 24 * 60 * 60 * 1000)
        .toLocaleDateString("en-US", { month: "short", day: "numeric" })
    : "Mar 21";

  const dateLabel = checkInDate && checkOutDate
    ? formatDateRange(checkInDate, checkOutDate)
    : "Apr 3 - 5, 2026";

  const diamondImg = "https://png.pngtree.com/png-vector/20241227/ourlarge/pngtree-pink-diamond-isolated-transparent-png-image_14913155.png";

  return (
    <div className="min-h-screen bg-white">
      <Navbar/>

      {/* DESKTOP */}
      <div className="hidden md:block max-w-[1120px] mx-auto px-6 lg:px-20 py-8 mt-20">
        <div className="flex items-center gap-3 mb-8">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-3xl font-semibold">Confirm and pay</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-16">
          <div>
            <div className="pb-8 border-b border-gray-200">
              <h2 className="text-xl font-semibold mb-5">1. Choose when to pay</h2>
              <div className="space-y-3">
                <label className={"flex items-start gap-4 p-4 border-2 rounded-xl cursor-pointer " + (payNow ? "border-gray-900" : "border-gray-200")}>
                  <input type="radio" name="pay" checked={payNow} onChange={() => setPayNow(true)} className="mt-0.5 accent-gray-900" />
                  <p className="font-semibold text-sm">Pay ${totalPrice.toFixed(2)} now</p>
                </label>
                <label className={"flex items-start gap-4 p-4 border-2 rounded-xl cursor-pointer " + (!payNow ? "border-gray-900" : "border-gray-200")}>
                  <input type="radio" name="pay" checked={!payNow} onChange={() => setPayNow(false)} className="mt-0.5 accent-gray-900" />
                  <div>
                    <p className="font-semibold text-sm">Pay $0 now</p>
                    <p className="text-sm text-gray-600 mt-0.5">
                      ${totalPrice.toFixed(2)} charged on {payLaterDate}. No extra fees.{" "}
                      <button className="underline font-semibold">More info</button>
                    </p>
                  </div>
                </label>
              </div>
              <button onClick={() => setShowLoginModal(true)} className="mt-6 w-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold py-4 rounded-xl text-base cursor-pointer">Next</button>
            </div>

            <div className="py-8 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-400">2. Add a payment method</h2>
            </div>

            <div className="py-8">
              <h2 className="text-xl font-semibold text-gray-400">3. Review your reservation</h2>
            </div>
          </div>

          {/* DESKTOP CARD */}
          <div className="hidden md:block">
            <div className="border border-gray-200 rounded-2xl p-6 sticky top-28 shadow-sm">
              <p className="font-semibold text-xl mb-2">${listing.price}</p>
              <button className="underline text-sm mb-2">Show price breakdown</button>
              <p className="text-gray-700 mb-2">for {nights} nights</p>

              <div className="border-t border-gray-200 pt-4 space-y-2">
                <div>
                  <p className="font-semibold text-sm">Check-in</p>
                  <p className="text-gray-600 text-sm">{checkInDate}</p>
                </div>
                <div>
                  <p className="font-semibold text-sm">Checkout</p>
                  <p className="text-gray-600 text-sm">{checkOutDate}</p>
                </div>
                <div>
                  <p className="font-semibold text-sm">Guests</p>
                  <p className="text-gray-600 text-sm">{guests} {guests === 1 ? "guest" : "guests"}</p>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4 space-y-2">
                <p className="font-semibold text-sm">Rates</p>
                <p className="text-gray-600 text-sm">Non-refundable · ${(listing.price * nights + serviceFee).toFixed(2)} total</p>
                <p className="text-gray-600 text-sm">Free cancellation for 24 hours. After that, non-refundable.</p>
                <p className="text-gray-600 text-sm">Refundable · ${(listing.price * nights + serviceFee + cleaningFee).toFixed(2)} total</p>
                <p className="text-gray-600 text-sm">Free cancellation before March 29. Partial refund after.</p>
              </div>

              <button className="mt-4 w-full bg-black text-white py-3 rounded-xl font-semibold">Reserve</button>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE */}
      <div className="md:hidden bg-white pb-28">
        <div className="flex items-start justify-between px-5 pt-14 pb-5">
          <h1 className="text-2xl font-semibold leading-tight">Review and continue</h1>
          <button onClick={() => navigate(-1)} className="p-1 mt-1">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* MOBILE FORM ONLY - Summary CARD HIDDEN */}
        <div className="px-5">
          <div className="py-5">
            <p className="font-semibold text-base mb-4">Choose when to pay</p>
            <div className="border border-gray-200 rounded-2xl overflow-hidden">
              <label className="flex items-center justify-between px-4 py-4 cursor-pointer">
                <p className="font-semibold text-sm">Pay ${totalPrice.toFixed(2)} now</p>
                <input type="radio" name="pay-mobile" checked={payNow} onChange={() => setPayNow(true)} className="w-5 h-5 accent-gray-900" />
              </label>
              <div className="border-t border-gray-200" />
              <label className="flex items-start justify-between px-4 py-4 cursor-pointer gap-3">
                <div>
                  <p className="font-semibold text-sm">Pay $0 now</p>
                  <p className="text-sm text-gray-600 mt-0.5">${totalPrice.toFixed(2)} charged on {payLaterDate}. No extra fees. <span className="underline font-semibold">More info</span></p>
                </div>
                <input type="radio" name="pay-mobile" checked={!payNow} onChange={() => setPayNow(false)} className="w-5 h-5 accent-gray-900 mt-0.5 flex-shrink-0" />
              </label>
            </div>
          </div>
        </div>

        <div className="fixed bottom-0 left-0 right-0 bg-white px-5 py-4 z-[60]">
          <button onClick={() => setShowLoginModal(true)} className="w-full bg-black text-white font-semibold py-4 rounded-2xl text-base">Next</button>
        </div>
      </div>

      <LoginModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />
    </div>
  );
};

export default BookingPage;