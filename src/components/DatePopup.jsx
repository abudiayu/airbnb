import { useState } from "react";

const DatePopup = ({ dateRange, setDateRange }) => {
  const [activeTab, setActiveTab] = useState("dates");
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek, year, month };
  };

  const renderCalendar = (monthOffset = 0) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + monthOffset, 1);
    const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth(date);
    const days = [];

    // Empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(<div key={`empty-${i}`} className="h-12" />);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const currentDate = new Date(year, month, day);
      const isCheckIn = dateRange.checkIn && currentDate.toDateString() === dateRange.checkIn.toDateString();
      const isCheckOut = dateRange.checkOut && currentDate.toDateString() === dateRange.checkOut.toDateString();
      const isInRange = dateRange.checkIn && dateRange.checkOut && currentDate > dateRange.checkIn && currentDate < dateRange.checkOut;
      const isPast = currentDate < new Date(new Date().setHours(0, 0, 0, 0));

      days.push(
        <button
          key={day}
          disabled={isPast}
          onClick={() => handleDateClick(currentDate)}
          className={`h-12 flex items-center justify-center rounded-full text-sm transition-all duration-200
            ${isPast ? "text-gray-300 cursor-not-allowed" : "hover:border-2 hover:border-gray-900"}
            ${isCheckIn || isCheckOut ? "bg-gray-900 text-white font-semibold" : ""}
            ${isInRange ? "bg-gray-100" : ""}
            ${!isPast && !isCheckIn && !isCheckOut ? "hover:bg-gray-100" : ""}
          `}
        >
          {day}
        </button>
      );
    }

    return days;
  };

  const handleDateClick = (date) => {
    if (!dateRange.checkIn || (dateRange.checkIn && dateRange.checkOut)) {
      setDateRange({ checkIn: date, checkOut: null });
    } else if (date > dateRange.checkIn) {
      setDateRange({ ...dateRange, checkOut: date });
    } else {
      setDateRange({ checkIn: date, checkOut: null });
    }
  };

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const dayNames = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

  return (
    <div className="absolute top-full mt-3 left-1/2 transform -translate-x-1/2 bg-white rounded-3xl shadow-2xl p-8 z-50 animate-fadeIn w-[850px]">
      
      {/* Tabs */}
      <div className="flex gap-4 mb-6 border-b border-gray-200">
        <button
          onClick={() => setActiveTab("dates")}
          className={`pb-3 px-4 text-sm font-semibold transition-colors ${
            activeTab === "dates" ? "text-gray-900 border-b-2 border-gray-900" : "text-gray-500"
          }`}
        >
          Dates
        </button>
        <button
          onClick={() => setActiveTab("months")}
          className={`pb-3 px-4 text-sm font-semibold transition-colors ${
            activeTab === "months" ? "text-gray-900 border-b-2 border-gray-900" : "text-gray-500"
          }`}
        >
          Months
        </button>
        <button
          onClick={() => setActiveTab("flexible")}
          className={`pb-3 px-4 text-sm font-semibold transition-colors ${
            activeTab === "flexible" ? "text-gray-900 border-b-2 border-gray-900" : "text-gray-500"
          }`}
        >
          Flexible
        </button>
      </div>

      {activeTab === "dates" && (
        <>
          {/* Navigation */}
          <div className="flex justify-between items-center mb-6">
            <button
              onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Two Months Side by Side */}
          <div className="grid grid-cols-2 gap-12">
            {[0, 1].map((offset) => {
              const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + offset, 1);
              return (
                <div key={offset}>
                  <h3 className="text-center font-semibold text-gray-900 mb-4">
                    {monthNames[date.getMonth()]} {date.getFullYear()}
                  </h3>
                  <div className="grid grid-cols-7 gap-1 mb-2">
                    {dayNames.map((day) => (
                      <div key={day} className="text-center text-xs font-semibold text-gray-500 h-8 flex items-center justify-center">
                        {day}
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-1">
                    {renderCalendar(offset)}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {activeTab === "months" && (
        <div className="py-8 text-center text-gray-500">
          <p>Select a month for your trip</p>
          <div className="grid grid-cols-4 gap-4 mt-6">
            {monthNames.map((month, index) => (
              <button
                key={index}
                className="p-4 border border-gray-300 rounded-xl hover:border-gray-900 transition-all"
              >
                {month}
              </button>
            ))}
          </div>
        </div>
      )}

      {activeTab === "flexible" && (
        <div className="py-8 text-center text-gray-500">
          <p>Choose flexible dates for your trip</p>
          <div className="grid grid-cols-3 gap-4 mt-6">
            {["Weekend", "Week", "Month"].map((option) => (
              <button
                key={option}
                className="p-6 border border-gray-300 rounded-xl hover:border-gray-900 transition-all"
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DatePopup;
