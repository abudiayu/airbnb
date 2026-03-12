import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const AirbnbOrg = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative h-[500px] mt-20">
        <img 
          src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=1600&q=80" 
          alt="Community" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <h1 className="text-5xl font-semibold text-white mb-4">Airbnb.org</h1>
          <p className="text-2xl text-white/90">Temporary housing for people in crisis</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Mission Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-semibold mb-6">Our mission</h2>
          <p className="text-xl text-gray-700 leading-relaxed max-w-4xl">
            Airbnb.org is a nonprofit organization dedicated to facilitating temporary stays for people in times of crisis. 
            We work with hosts and partners around the world to provide safe, comfortable housing when it's needed most.
          </p>
        </div>

        {/* How We Help Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-semibold mb-8">How we help</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl">
            {/* Card 1 */}
            <div className="relative h-80 rounded-2xl overflow-hidden group cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1451847251646-8a6c0dd1510c?w=700&q=80" 
                alt="Emergency housing" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-semibold mb-2">Emergency housing for disaster relief</h3>
                <p className="text-sm opacity-90">Providing shelter during natural disasters and emergencies</p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="relative h-80 rounded-2xl overflow-hidden group cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=700&q=80" 
                alt="Refugee support" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-semibold mb-2">Support for refugees and asylum seekers</h3>
                <p className="text-sm opacity-90">Safe housing for those displaced from their homes</p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="relative h-80 rounded-2xl overflow-hidden group cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=700&q=80" 
                alt="Medical housing" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-semibold mb-2">Housing for medical patients and caregivers</h3>
                <p className="text-sm opacity-90">Comfortable stays near medical facilities</p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="relative h-80 rounded-2xl overflow-hidden group cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1584515933487-779824d29309?w=700&q=80" 
                alt="Frontline workers" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-semibold mb-2">Temporary stays for frontline workers</h3>
                <p className="text-sm opacity-90">Supporting those who serve our communities</p>
              </div>
            </div>
          </div>
        </div>

        {/* Impact Section */}
        <div className="bg-gray-50 rounded-2xl p-12 mb-20">
          <h2 className="text-3xl font-semibold mb-8 text-center">Our impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-semibold text-pink-600 mb-2">100K+</div>
              <p className="text-gray-700">People helped</p>
            </div>
            <div>
              <div className="text-5xl font-semibold text-pink-600 mb-2">50K+</div>
              <p className="text-gray-700">Hosts participating</p>
            </div>
            <div>
              <div className="text-5xl font-semibold text-pink-600 mb-2">100+</div>
              <p className="text-gray-700">Countries served</p>
            </div>
          </div>
        </div>

        {/* Get Involved Section */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-semibold mb-6">Get involved</h2>
          <p className="text-xl text-gray-700 mb-8">
            Join our community of hosts making a difference. Open your home to those in need.
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-lg hover:from-pink-600 hover:to-red-600 transition-all font-semibold text-lg">
            Become a host
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AirbnbOrg;
