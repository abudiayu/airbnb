import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const Discrimination = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 mt-20">
        <h1 className="text-4xl font-semibold mb-8">Combating Discrimination</h1>
        
        <div className="prose max-w-none space-y-6 text-gray-700">
          <section>
            <h2 className="text-2xl font-semibold mb-4">Our commitment</h2>
            <p>Airbnb is committed to building a community where everyone feels welcome and respected, regardless of race, religion, national origin, disability, sex, gender identity, sexual orientation, or age.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Nondiscrimination Policy</h2>
            <p>Our Nondiscrimination Policy requires hosts and guests to treat everyone with respect. Discrimination is not tolerated on our platform.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Report discrimination</h2>
            <p>If you experience or witness discrimination, please report it immediately. We take all reports seriously and will take appropriate action.</p>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Discrimination;
