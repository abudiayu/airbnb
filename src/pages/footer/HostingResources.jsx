import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const HostingResources = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 mt-20">
        <h1 className="text-4xl font-semibold mb-8">Hosting Resources</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 border border-gray-200 rounded-xl hover:shadow-lg transition-shadow">
            <h2 className="text-xl font-semibold mb-3">Getting started</h2>
            <p className="text-gray-600 mb-4">Learn the basics of hosting on Airbnb</p>
            <a href="#" className="text-rose-500 font-semibold hover:underline">Learn more →</a>
          </div>
          
          <div className="p-6 border border-gray-200 rounded-xl hover:shadow-lg transition-shadow">
            <h2 className="text-xl font-semibold mb-3">Hosting tips</h2>
            <p className="text-gray-600 mb-4">Expert advice to improve your listing</p>
            <a href="#" className="text-rose-500 font-semibold hover:underline">Learn more →</a>
          </div>
          
          <div className="p-6 border border-gray-200 rounded-xl hover:shadow-lg transition-shadow">
            <h2 className="text-xl font-semibold mb-3">Safety guidelines</h2>
            <p className="text-gray-600 mb-4">Keep yourself and your guests safe</p>
            <a href="#" className="text-rose-500 font-semibold hover:underline">Learn more →</a>
          </div>
          
          <div className="p-6 border border-gray-200 rounded-xl hover:shadow-lg transition-shadow">
            <h2 className="text-xl font-semibold mb-3">Pricing tools</h2>
            <p className="text-gray-600 mb-4">Set competitive prices for your listing</p>
            <a href="#" className="text-rose-500 font-semibold hover:underline">Learn more →</a>
          </div>
          
          <div className="p-6 border border-gray-200 rounded-xl hover:shadow-lg transition-shadow">
            <h2 className="text-xl font-semibold mb-3">Photography tips</h2>
            <p className="text-gray-600 mb-4">Take great photos of your space</p>
            <a href="#" className="text-rose-500 font-semibold hover:underline">Learn more →</a>
          </div>
          
          <div className="p-6 border border-gray-200 rounded-xl hover:shadow-lg transition-shadow">
            <h2 className="text-xl font-semibold mb-3">Host community</h2>
            <p className="text-gray-600 mb-4">Connect with other hosts</p>
            <a href="#" className="text-rose-500 font-semibold hover:underline">Learn more →</a>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default HostingResources;
