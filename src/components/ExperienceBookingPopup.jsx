import { useState } from "react";

const TIMES = [
  { id: 1, label: "Friday, March 20", time: "3:00 – 4:30 PM", spots: 10 },
  { id: 2, label: "Saturday, March 21", time: "10:00 – 11:30 AM", spots: 6 },
  { id: 3, label: "Sunday, March 22", time: "2:00 – 3:30 PM", spots: 4 },
  { id: 4, label: "Monday, March 23", time: "5:00 – 6:30 PM", spots: 8 },
];

const ExperienceBookingPopup = ({ isOpen, onClose, price = 50 }) => {
  const [selectedTime, setSelectedTime] = useState(TIMES[0]);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);

  const totalGuests = adults + children;
  const total = price * totalGuests;

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/40 z-[60]" onClick={onClose} />

      {/* Slide-in card */}
      <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center pointer-events-none">
        <div
          className="pointer-events-auto w-full sm:w-[440px] bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl max-h-[92vh] overflow-y-auto"
          style={{ animation: "slideUp 0.3s cubic-bezier(0.32,0.72,0,1)" }}
        >
          {/* Drag handle (mobile only) */}
          <div className="flex justify-center pt-3 pb-1 sm:hidden">
            <div className="w-10 h-1 bg-gray-300 rounded-full" />
          </div>

          {/* Header */}
          <div className="flex items-center justify-between px-6 pt-4 pb-3 border-b border-gray-100">
            <h2 className="text-base font-semibold text-gray-900">Book your experience</h2>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Close"
            >
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="px-6 py-5 space-y-6">

            {/* Section 1: Select a time */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Select a time</h3>
              <div className="space-y-2">
                {TIMES.map((slot) => (
                  <button
                    key={slot.id}
                    onClick={() => setSelectedTime(slot)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border text-left transition-all ${
                      selectedTime.id === slot.id
                        ? "border-gray-900 bg-gray-50 shadow-sm"
                        : "border-gray-200 hover:border-gray-400"
                    }`}
                  >
                    <div>
                      <p className="text-sm font-medium text-gray-900">{slot.label}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{slot.time}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">{slot.spots} spots</span>
                      {selectedTime.id === slot.id && (
                        <svg className="w-4 h-4 text-gray-900" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Section 2: Guests */}
            <div className="border-t border-gray-100 pt-5">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Guests</h3>
              <div className="space-y-4">
                {[
                  { label: "Adults", sub: "Age 14+", count: adults, setCount: setAdults, min: 1 },
                  { label: "Children", sub: "Ages 2–13", count: children, setCount: setChildren, min: 0 },
                ].map(({ label, sub, count, setCount, min }) => (
                  <div key={label} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{label}</p>
                      <p className="text-xs text-gray-500">{sub}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setCount(Math.max(min, count - 1))}
                        disabled={count <= min}
                        className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-colors ${
                          count <= min
                            ? "border-gray-200 text-gray-300 cursor-not-allowed"
                            : "border-gray-400 text-gray-700 hover:border-gray-900"
                        }`}
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M20 12H4" />
                        </svg>
                      </button>
                      <span className="w-5 text-center text-sm font-semibold text-gray-900">{count}</span>
                      <button
                        onClick={() => setCount(count + 1)}
                        className="w-8 h-8 rounded-full border-2 border-gray-400 text-gray-700 hover:border-gray-900 flex items-center justify-center transition-colors"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
                {totalGuests > 0 && (
                  <p className="text-xs text-gray-500">{totalGuests} guest{totalGuests > 1 ? "s" : ""} total</p>
                )}
              </div>
            </div>

            {/* Section 3: Pricing */}
            <div className="border-t border-gray-100 pt-5">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Pricing</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-gray-700">
                  <span>${price} × {totalGuests} guest{totalGuests > 1 ? "s" : ""}</span>
                  <span className="font-medium">${total}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Private pricing available</span>
                  <span>—</span>
                </div>
                <div className="text-gray-500">
                  <span>{selectedTime.spots} spots available</span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
                <span className="text-sm font-semibold text-gray-900">Total</span>
                <span className="text-base font-bold text-gray-900">${total}</span>
              </div>
            </div>

            {/* Reserve button */}
            <button className="w-full bg-rose-500 hover:bg-rose-600 active:bg-rose-700 text-white font-semibold py-3.5 rounded-xl transition-colors duration-200 text-sm">
              Reserve
            </button>
            <p className="text-center text-xs text-gray-500 -mt-2 pb-2">You won't be charged yet</p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from { transform: translateY(60px); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
      `}</style>
    </>
  );
};

export default ExperienceBookingPopup;
