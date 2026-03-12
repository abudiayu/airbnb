import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const CancellationOptions = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 mt-20">
        <h1 className="text-4xl font-semibold mb-8">Cancellation Options</h1>
        
        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">Flexible cancellation policies</h2>
            <p className="text-gray-700 mb-6">Choose the policy that works best for you</p>
            
            <div className="space-y-6">
              <div className="p-6 border-2 border-gray-900 rounded-xl">
                <h3 className="text-xl font-semibold mb-2">Flexible</h3>
                <p className="text-gray-700 mb-2">Full refund 1 day prior to arrival</p>
                <p className="text-sm text-gray-600">Cancel up to 24 hours before check-in for a full refund</p>
              </div>
              
              <div className="p-6 border border-gray-200 rounded-xl">
                <h3 className="text-xl font-semibold mb-2">Moderate</h3>
                <p className="text-gray-700 mb-2">Full refund 5 days prior to arrival</p>
                <p className="text-sm text-gray-600">Cancel up to 5 days before check-in for a full refund</p>
              </div>
              
              <div className="p-6 border border-gray-200 rounded-xl">
                <h3 className="text-xl font-semibold mb-2">Strict</h3>
                <p className="text-gray-700 mb-2">Full refund for cancellations up to 30 days before check-in</p>
                <p className="text-sm text-gray-600">50% refund for cancellations made 7-30 days before check-in</p>
              </div>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CancellationOptions;
