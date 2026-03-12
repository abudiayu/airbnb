import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const HostYourHome = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 mt-20">
        <h1 className="text-4xl font-semibold mb-4">Airbnb your home</h1>
        <p className="text-xl text-gray-600 mb-12">Earn extra income and meet interesting people</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="text-center">
            <div className="text-5xl mb-4">🏠</div>
            <h2 className="text-xl font-semibold mb-2">It's simple</h2>
            <p className="text-gray-600">List your space, set your price, and start earning</p>
          </div>
          
          <div className="text-center">
            <div className="text-5xl mb-4">🛡️</div>
            <h2 className="text-xl font-semibold mb-2">We've got you covered</h2>
            <p className="text-gray-600">AirCover provides protection for every booking</p>
          </div>
          
          <div className="text-center">
            <div className="text-5xl mb-4">💰</div>
            <h2 className="text-xl font-semibold mb-2">You're in control</h2>
            <p className="text-gray-600">Set your own schedule and prices</p>
          </div>
        </div>

        <div className="text-center">
          <button className="px-8 py-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold rounded-lg hover:from-rose-600 hover:to-pink-600 transition-all text-lg">
            Get started
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default HostYourHome;
