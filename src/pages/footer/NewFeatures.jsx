import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const NewFeatures = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 mt-20">
        <h1 className="text-4xl font-semibold mb-4">New Features</h1>
        <p className="text-xl text-gray-600 mb-12">Discover what's new on Airbnb</p>
        
        <div className="space-y-8">
          <div className="p-8 bg-gradient-to-r from-rose-50 to-pink-50 rounded-xl">
            <span className="inline-block px-3 py-1 bg-rose-500 text-white text-sm font-semibold rounded-full mb-4">NEW</span>
            <h2 className="text-2xl font-semibold mb-3">Enhanced search filters</h2>
            <p className="text-gray-700 mb-4">Find exactly what you're looking for with our improved search experience</p>
            <button className="px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors">
              Try it now
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 border border-gray-200 rounded-xl">
              <h3 className="text-xl font-semibold mb-2">Flexible dates</h3>
              <p className="text-gray-600">Search by month or season instead of specific dates</p>
            </div>
            
            <div className="p-6 border border-gray-200 rounded-xl">
              <h3 className="text-xl font-semibold mb-2">Split payments</h3>
              <p className="text-gray-600">Pay for your trip in installments</p>
            </div>
            
            <div className="p-6 border border-gray-200 rounded-xl">
              <h3 className="text-xl font-semibold mb-2">Virtual tours</h3>
              <p className="text-gray-600">Explore listings with 360° virtual tours</p>
            </div>
            
            <div className="p-6 border border-gray-200 rounded-xl">
              <h3 className="text-xl font-semibold mb-2">Instant booking</h3>
              <p className="text-gray-600">Book instantly without waiting for host approval</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default NewFeatures;
