import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const SafetyInfo = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 mt-20">
        <h1 className="text-4xl font-semibold mb-8">Safety Information</h1>
        
        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">Your safety is our priority</h2>
            <p className="text-gray-700 mb-4">We're committed to keeping you safe during your stay.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Safety features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 border border-gray-200 rounded-xl">
                <h3 className="font-semibold mb-2">Verified listings</h3>
                <p className="text-gray-600">All listings are verified for accuracy and safety</p>
              </div>
              <div className="p-6 border border-gray-200 rounded-xl">
                <h3 className="font-semibold mb-2">Secure payments</h3>
                <p className="text-gray-600">Never pay outside of the Airbnb platform</p>
              </div>
              <div className="p-6 border border-gray-200 rounded-xl">
                <h3 className="font-semibold mb-2">24/7 support</h3>
                <p className="text-gray-600">Get help anytime, anywhere</p>
              </div>
              <div className="p-6 border border-gray-200 rounded-xl">
                <h3 className="font-semibold mb-2">Safety standards</h3>
                <p className="text-gray-600">Hosts must meet our safety requirements</p>
              </div>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default SafetyInfo;
