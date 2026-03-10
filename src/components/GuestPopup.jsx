const GuestPopup = ({ guests, setGuests }) => {
  const updateGuests = (type, operation) => {
    setGuests((prev) => ({
      ...prev,
      [type]: operation === "increment" ? prev[type] + 1 : Math.max(0, prev[type] - 1),
    }));
  };

  const guestTypes = [
    {
      type: "adults",
      label: "Adults",
      description: "Ages 13 or above",
    },
    {
      type: "children",
      label: "Children",
      description: "Ages 2-12",
    },
    {
      type: "infants",
      label: "Infants",
      description: "Under 2",
    },
    {
      type: "pets",
      label: "Pets",
      description: "Bringing a service animal?",
    },
  ];

  return (
    <div className="absolute top-full mt-3 right-0 bg-white rounded-3xl shadow-2xl p-6 z-50 animate-fadeIn w-96">
      {guestTypes.map((guest, index) => (
        <div
          key={guest.type}
          className={`flex items-center justify-between py-6 ${
            index !== guestTypes.length - 1 ? "border-b border-gray-200" : ""
          }`}
        >
          <div>
            <div className="font-semibold text-gray-900">{guest.label}</div>
            <div className="text-sm text-gray-500">{guest.description}</div>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => updateGuests(guest.type, "decrement")}
              disabled={guests[guest.type] === 0}
              className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all ${
                guests[guest.type] === 0
                  ? "border-gray-200 text-gray-300 cursor-not-allowed"
                  : "border-gray-400 text-gray-600 hover:border-gray-900"
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
              </svg>
            </button>
            <span className="w-8 text-center font-medium text-gray-900">{guests[guest.type]}</span>
            <button
              onClick={() => updateGuests(guest.type, "increment")}
              className="w-8 h-8 rounded-full border border-gray-400 text-gray-600 hover:border-gray-900 flex items-center justify-center transition-all"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default GuestPopup;
