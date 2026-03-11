import { useState, useEffect } from "react";

const BookingCalendar = ({ isOpen, onClose, onSelectDates, initialCheckIn, initialCheckOut }) => {
  const [checkIn, setCheckIn] = useState(initialCheckIn || null);
  const [checkOut, setCheckOut] = useState(initialCheckOut || null);
  const [currentMonth, setCurrentMonth] = useState(initialCheckIn ? new Date(initialCheckIn.getFullYear(), initialCheckIn.getMonth()) : new Date(2026, 2)); // March 2026

  // Update dates when initial values change
  useEffect(() => {
    if (initialCheckIn) setCheckIn(initialCheckIn);
    if (initialCheckOut) setCheckOut(initialCheckOut);
  }, [initialCheckIn, initialCheckOut]);

  if (!isOpen) return null;

  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const daysOfWeek = ["S", "M", "T", "W", "T", "F", "S"];

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    return days;
  };

  const nextMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1);
  const currentMonthDays = getDaysInMonth(currentMonth);
  const nextMonthDays = getDaysInMonth(nextMonth);

  const handleDateClick = (date) => {
    if (!date) return;
    
    if (!checkIn || (checkIn && checkOut)) {
      setCheckIn(date);
      setCheckOut(null);
    } else if (checkIn && !checkOut) {
      if (date > checkIn) {
        setCheckOut(date);
      } else {
        setCheckIn(date);
        setCheckOut(null);
      }
    }
  };

  const isDateInRange = (date) => {
    if (!date || !checkIn || !checkOut) return false;
    return date > checkIn && date < checkOut;
  };

  const isDateSelected = (date) => {
    if (!date) return false;
    return (checkIn && date.getTime() === checkIn.getTime()) || 
           (checkOut && date.getTime() === checkOut.getTime());
  };

  const formatDate = (date) => {
    if (!date) return "";
    return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
  };

  const formatDateLong = (date) => {
    if (!date) return "";
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
  };

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0;
    return Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
  };

  const nights = calculateNights();

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-semibold mb-1">
                {nights > 0 ? `${nights} ${nights === 1 ? 'night' : 'nights'} in Cape Town` : "Select dates"}
              </h2>
              {checkIn && checkOut && (
                <p className="text-gray-600">
                  {formatDateLong(checkIn)} - {formatDateLong(checkOut)}
                </p>
              )}
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Calendar */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          <div className="grid grid-cols-2 gap-8">
            {/* Current Month */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <button
                  onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <h3 className="font-semibold">{months[currentMonth.getMonth()]} {currentMonth.getFullYear()}</h3>
                <div className="w-9"></div>
              </div>
              <div className="grid grid-cols-7 gap-1 mb-2">
                {daysOfWeek.map((day, i) => (
                  <div key={i} className="text-center text-xs font-semibold text-gray-600 py-2">{day}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {currentMonthDays.map((date, i) => (
                  <button
                    key={i}
                    onClick={() => handleDateClick(date)}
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

            {/* Next Month */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-9"></div>
                <h3 className="font-semibold">{months[nextMonth.getMonth()]} {nextMonth.getFullYear()}</h3>
                <button
                  onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
              <div className="grid grid-cols-7 gap-1 mb-2">
                {daysOfWeek.map((day, i) => (
                  <div key={i} className="text-center text-xs font-semibold text-gray-600 py-2">{day}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {nextMonthDays.map((date, i) => (
                  <button
                    key={i}
                    onClick={() => handleDateClick(date)}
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
          </div>

          <button
            onClick={() => {
              setCheckIn(null);
              setCheckOut(null);
            }}
            className="mt-6 text-sm font-semibold underline hover:text-gray-600"
          >
            Clear dates
          </button>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 flex items-center justify-end gap-4">
          <button
            onClick={onClose}
            className="px-6 py-2 font-semibold hover:bg-gray-100 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              if (checkIn && checkOut) {
                onSelectDates(checkIn, checkOut);
                onClose();
              }
            }}
            disabled={!checkIn || !checkOut}
            className={`px-6 py-2 font-semibold rounded-lg transition-colors ${
              checkIn && checkOut
                ? "bg-gray-900 text-white hover:bg-gray-800"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingCalendar;
