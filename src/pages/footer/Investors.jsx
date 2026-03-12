import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const Investors = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 mt-20">
        <h1 className="text-4xl font-semibold mb-8">Investor Relations</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="p-6 bg-gray-50 rounded-xl">
            <h2 className="text-3xl font-bold mb-2">$150B</h2>
            <p className="text-gray-600">Market capitalization</p>
          </div>
          <div className="p-6 bg-gray-50 rounded-xl">
            <h2 className="text-3xl font-bold mb-2">150M+</h2>
            <p className="text-gray-600">Users worldwide</p>
          </div>
          <div className="p-6 bg-gray-50 rounded-xl">
            <h2 className="text-3xl font-bold mb-2">220+</h2>
            <p className="text-gray-600">Countries and regions</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="p-6 border border-gray-200 rounded-xl">
            <h3 className="text-xl font-semibold mb-2">Financial reports</h3>
            <p className="text-gray-600 mb-4">Access our quarterly and annual financial statements</p>
            <a href="#" className="text-rose-500 font-semibold hover:underline">View reports →</a>
          </div>
          
          <div className="p-6 border border-gray-200 rounded-xl">
            <h3 className="text-xl font-semibold mb-2">Stock information</h3>
            <p className="text-gray-600 mb-4">Get the latest stock price and trading information</p>
            <a href="#" className="text-rose-500 font-semibold hover:underline">View stock →</a>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Investors;
