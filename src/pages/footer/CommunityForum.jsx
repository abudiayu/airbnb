import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const CommunityForum = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 mt-20">
        <h1 className="text-4xl font-semibold mb-4">Community Forum</h1>
        <p className="text-xl text-gray-600 mb-12">Connect with hosts and guests from around the world</p>
        
        <div className="space-y-6">
          {[
            { title: "Tips for new hosts", replies: 234, category: "Hosting" },
            { title: "Best practices for guest communication", replies: 156, category: "Hosting" },
            { title: "How to handle difficult situations", replies: 89, category: "Support" },
            { title: "Pricing strategies that work", replies: 312, category: "Hosting" },
            { title: "Creating the perfect listing", replies: 198, category: "Hosting" }
          ].map((topic, index) => (
            <div key={index} className="p-6 border border-gray-200 rounded-xl hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-sm text-rose-500 font-semibold">{topic.category}</span>
                  <h2 className="text-xl font-semibold mt-1 mb-2">{topic.title}</h2>
                  <p className="text-gray-600">{topic.replies} replies</p>
                </div>
                <button className="text-rose-500 font-semibold hover:underline">View →</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CommunityForum;
