import { useState } from "react";

const LanguagePopup = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState("language");
  const [translationEnabled, setTranslationEnabled] = useState(true);

  if (!isOpen) return null;

  const suggestedLanguages = [
    { language: "English", region: "India" },
    { language: "English", region: "United Kingdom" },
  ];

  const allLanguages = [
    { language: "Bahasa Indonesia", region: "Indonesia" },
    { language: "Català", region: "España" },
    { language: "Čeština", region: "Česká republika" },
    { language: "Dansk", region: "Danmark" },
    { language: "Deutsch", region: "Deutschland" },
    { language: "English", region: "Australia" },
    { language: "English", region: "Canada" },
    { language: "English", region: "India" },
    { language: "English", region: "United Kingdom" },
    { language: "English", region: "United States" },
    { language: "Español", region: "Argentina" },
    { language: "Español", region: "España" },
    { language: "Español", region: "México" },
  ];

  const currencies = [
    { code: "USD", name: "United States dollar", symbol: "$" },
    { code: "EUR", name: "Euro", symbol: "€" },
    { code: "GBP", name: "British pound", symbol: "£" },
    { code: "INR", name: "Indian rupee", symbol: "₹" },
    { code: "AUD", name: "Australian dollar", symbol: "A$" },
    { code: "CAD", name: "Canadian dollar", symbol: "C$" },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden animate-fadeIn">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Close"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab("language")}
            className={`flex-1 px-6 py-4 text-sm font-semibold transition-colors ${
              activeTab === "language"
                ? "text-gray-900 border-b-2 border-gray-900"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Language and region
          </button>
          <button
            onClick={() => setActiveTab("currency")}
            className={`flex-1 px-6 py-4 text-sm font-semibold transition-colors ${
              activeTab === "currency"
                ? "text-gray-900 border-b-2 border-gray-900"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Currency
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-180px)] p-6">
          {activeTab === "language" ? (
            <>
              {/* Translation Toggle */}
              <div className="mb-8 pb-6 border-b border-gray-200">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-gray-900">Translation</h3>
                      <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                      </svg>
                    </div>
                    <p className="text-sm text-gray-600">
                      Automatically translate descriptions and reviews to English.
                    </p>
                  </div>
                  <button
                    onClick={() => setTranslationEnabled(!translationEnabled)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      translationEnabled ? "bg-gray-900" : "bg-gray-300"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        translationEnabled ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Suggested Languages */}
              <div className="mb-8">
                <h3 className="font-semibold text-gray-900 mb-4">Suggested languages and regions</h3>
                <div className="grid grid-cols-2 gap-3">
                  {suggestedLanguages.map((item, index) => (
                    <button
                      key={index}
                      className="text-left p-3 rounded-lg border border-gray-300 hover:border-gray-900 transition-colors"
                    >
                      <div className="font-medium text-gray-900">{item.language}</div>
                      <div className="text-sm text-gray-600">{item.region}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* All Languages */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-4">Choose a language and region</h3>
                <div className="grid grid-cols-2 gap-3">
                  {allLanguages.map((item, index) => (
                    <button
                      key={index}
                      className="text-left p-3 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="font-medium text-gray-900">{item.language}</div>
                      <div className="text-sm text-gray-600">{item.region}</div>
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Currency Selection */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-4">Choose a currency</h3>
                <div className="space-y-2">
                  {currencies.map((currency, index) => (
                    <button
                      key={index}
                      className="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-between"
                    >
                      <div>
                        <div className="font-medium text-gray-900">
                          {currency.name} - {currency.code}
                        </div>
                      </div>
                      <div className="text-gray-600">{currency.symbol}</div>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default LanguagePopup;
