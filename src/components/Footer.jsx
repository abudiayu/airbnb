import { useState } from "react";
import { Link } from "react-router-dom";
import LanguagePopup from "./LanguagePopup";

const Footer = () => {
  const [showLanguagePopup, setShowLanguagePopup] = useState(false);

  return (
    <>
      <footer className="bg-gray-50 border-t border-gray-200 mt-12 text-sm text-gray-700">

        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-4">
          <div className="flex flex-wrap items-center gap-1 text-xs text-gray-500">
            {["Airbnb", "United Kingdom", "England", "Greater London", "London"].map((crumb, i, arr) => (
              <span key={crumb} className="flex items-center gap-1">
                <a href="#" className="hover:underline">{crumb}</a>
                {i < arr.length - 1 && <span>›</span>}
              </span>
            ))}
          </div>
        </div>

        {/* Explore other options */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 border-t border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-4">Explore other options in and around Wembley Park</h3>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {[
              "Durham Vacation rentals", "Paris Vacation rentals", "Picardie Vacation rentals",
              "Grand Paris Vacation rentals", "Thames River Vacation rentals", "Amsterdam Vacation rentals",
              "South West Vacation rentals", "Inner London Vacation rentals", "Rivière Vacation rentals",
            ].map((item) => (
              <a key={item} href="#" className="text-xs hover:underline text-gray-600">{item}</a>
            ))}
          </div>
        </div>

        {/* Other types of stays */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 border-t border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-4">Other types of stays on Airbnb</h3>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {[
              "London vacation rentals", "London monthly stays",
              "Apartment vacation rentals in London", "Apartment vacation rentals in Greater London",
              "Apartment vacation rentals in England", "Apartment vacation rentals in United Kingdom",
            ].map((item) => (
              <a key={item} href="#" className="text-xs hover:underline text-gray-600">{item}</a>
            ))}
          </div>
        </div>

        {/* 4-column links */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-t border-gray-200">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {/* Support */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Support</h3>
              <ul className="space-y-3">
                {[
                  ["Help Center", "/help-center"],
                  ["Get help with a safety issue", "#"],
                  ["AirCover", "/aircover"],
                  ["Travel insurance", "#"],
                  ["Anti-discrimination", "/discrimination"],
                  ["Disability support", "/accessibility"],
                  ["Cancellation options", "/cancellation"],
                  ["Report neighborhood concern", "#"],
                ].map(([label, to]) => (
                  <li key={label}>
                    <Link to={to} className="text-sm text-gray-600 hover:underline">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hosting */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Hosting</h3>
              <ul className="space-y-3">
                {[
                  ["Airbnb your home", "/host-your-home"],
                  ["Airbnb your experience", "#"],
                  ["Airbnb your service", "#"],
                  ["AirCover for Hosts", "/aircover-hosts"],
                  ["Hosting resources", "/hosting-resources"],
                  ["Community forum", "/community-forum"],
                  ["Hosting responsibly", "#"],
                  ["Airbnb-friendly apartments", "#"],
                  ["Join a free hosting class", "#"],
                  ["Find a co‑host", "#"],
                  ["Refer a host", "#"],
                ].map(([label, to]) => (
                  <li key={label}>
                    <Link to={to} className="text-sm text-gray-600 hover:underline">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Airbnb */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Airbnb</h3>
              <ul className="space-y-3">
                {[
                  ["2025 Summer Release", "#"],
                  ["Newsroom", "/newsroom"],
                  ["Careers", "/careers"],
                  ["Investors", "/investors"],
                  ["Gift cards", "#"],
                  ["Airbnb.org emergency stays", "/airbnb-org"],
                ].map(([label, to]) => (
                  <li key={label}>
                    <Link to={to} className="text-sm text-gray-600 hover:underline">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Empty 4th column placeholder for balance */}
            <div />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Left: copyright + links */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-gray-600">
              <span>© 2026 Airbnb, Inc.</span>
              <span>·</span>
              <Link to="/privacy" className="hover:underline">Privacy</Link>
              <span>·</span>
              <Link to="/terms" className="hover:underline">Terms</Link>
              <span>·</span>
              <a href="#" className="hover:underline">Your Privacy Choices</a>
            </div>

            {/* Right: language, currency, social */}
            <div className="flex items-center gap-4 text-xs">
              <button
                onClick={() => setShowLanguagePopup(true)}
                className="flex items-center gap-1 font-semibold text-gray-900 hover:underline"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                </svg>
                English (US)
              </button>
              <button className="font-semibold text-gray-900 hover:underline">$ USD</button>

              {/* Social icons */}
              <div className="flex items-center gap-3 ml-1">
                {/* Facebook */}
                <a href="#" aria-label="Facebook" className="text-gray-700 hover:text-gray-900 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                {/* X (Twitter) */}
                <a href="#" aria-label="X" className="text-gray-700 hover:text-gray-900 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                {/* Instagram */}
                <a href="#" aria-label="Instagram" className="text-gray-700 hover:text-gray-900 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

      </footer>

      <LanguagePopup
        isOpen={showLanguagePopup}
        onClose={() => setShowLanguagePopup(false)}
      />
    </>
  );
};

export default Footer;
