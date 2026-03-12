import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const Privacy = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 mt-20">
        <h1 className="text-4xl font-semibold mb-8">Privacy Policy</h1>
        
        <div className="prose max-w-none space-y-6 text-gray-700">
          <p className="text-sm text-gray-500">Last updated: March 12, 2026</p>
          
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-900">1. Information We Collect</h2>
            <p>We collect information you provide directly to us, such as when you create an account, make a reservation, or contact us for support.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-900">2. How We Use Your Information</h2>
            <p>We use the information we collect to provide, maintain, and improve our services, process transactions, and communicate with you.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-900">3. Information Sharing</h2>
            <p>We may share your information with hosts, service providers, and as required by law. We do not sell your personal information.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-900">4. Your Rights</h2>
            <p>You have the right to access, update, or delete your personal information. You can manage your privacy settings in your account.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-900">5. Contact Us</h2>
            <p>If you have questions about this Privacy Policy, please contact us at privacy@airbnb.com</p>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Privacy;
