import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const AirCoverHosts = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 mt-20">
        <h1 className="text-4xl font-semibold mb-4">AirCover for Hosts</h1>
        <p className="text-xl text-gray-600 mb-12">Comprehensive protection for every booking—at no extra cost</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="p-8 bg-gray-50 rounded-xl">
            <h2 className="text-2xl font-semibold mb-4">$3M damage protection</h2>
            <p className="text-gray-700">Protection against property damage caused by guests</p>
          </div>
          
          <div className="p-8 bg-gray-50 rounded-xl">
            <h2 className="text-2xl font-semibold mb-4">$1M liability insurance</h2>
            <p className="text-gray-700">Coverage for third-party claims of bodily injury or property damage</p>
          </div>
          
          <div className="p-8 bg-gray-50 rounded-xl">
            <h2 className="text-2xl font-semibold mb-4">Income loss protection</h2>
            <p className="text-gray-700">Reimbursement if a guest cancels last minute</p>
          </div>
          
          <div className="p-8 bg-gray-50 rounded-xl">
            <h2 className="text-2xl font-semibold mb-4">24/7 safety line</h2>
            <p className="text-gray-700">Get help anytime with urgent safety issues</p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AirCoverHosts;
