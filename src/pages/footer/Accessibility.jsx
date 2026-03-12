import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const Accessibility = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 mt-20">
        <h1 className="text-4xl font-semibold mb-8">Supporting People with Disabilities</h1>
        
        <div className="prose max-w-none space-y-6 text-gray-700">
          <section>
            <h2 className="text-2xl font-semibold mb-4">Accessibility features</h2>
            <p>We're committed to making travel accessible for everyone. Hosts can highlight accessibility features in their listings.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Search filters</h2>
            <ul className="space-y-2">
              <li>Step-free guest entrance</li>
              <li>Guest entrance wider than 32 inches</li>
              <li>Accessible parking spot</li>
              <li>Step-free bedroom access</li>
              <li>Accessible bathroom</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Service animals</h2>
            <p>Service animals are always welcome on Airbnb, regardless of a Host's pet policy.</p>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Accessibility;
