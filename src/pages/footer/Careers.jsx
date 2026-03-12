import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const Careers = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 mt-20">
        <h1 className="text-4xl font-semibold mb-4">Careers at Airbnb</h1>
        <p className="text-xl text-gray-600 mb-12">Join us in creating a world where anyone can belong anywhere</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="relative h-64 rounded-xl overflow-hidden">
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80" alt="Team" className="w-full h-full object-cover" />
          </div>
          <div className="relative h-64 rounded-xl overflow-hidden">
            <img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&q=80" alt="Office" className="w-full h-full object-cover" />
          </div>
        </div>

        <h2 className="text-2xl font-semibold mb-6">Open Positions</h2>
        <div className="space-y-4">
          {[
            { title: "Senior Software Engineer", location: "San Francisco, CA", type: "Full-time" },
            { title: "Product Designer", location: "Remote", type: "Full-time" },
            { title: "Customer Support Specialist", location: "New York, NY", type: "Full-time" },
            { title: "Data Analyst", location: "London, UK", type: "Full-time" },
            { title: "Marketing Manager", location: "Paris, France", type: "Full-time" }
          ].map((job, index) => (
            <div key={index} className="p-6 border border-gray-200 rounded-xl hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-semibold mb-2">{job.title}</h3>
                  <p className="text-gray-600">{job.location} · {job.type}</p>
                </div>
                <button className="px-6 py-2 bg-rose-500 text-white rounded-lg hover:bg-rose-600 transition-colors">
                  Apply
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Careers;
