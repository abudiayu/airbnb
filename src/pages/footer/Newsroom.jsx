import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const Newsroom = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 mt-20">
        <h1 className="text-4xl font-semibold mb-12">Newsroom</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { 
              title: "Airbnb announces new safety features", 
              date: "March 10, 2026",
              image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80"
            },
            { 
              title: "Expanding our commitment to sustainability", 
              date: "March 5, 2026",
              image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
            },
            { 
              title: "New tools for hosts to manage bookings", 
              date: "February 28, 2026",
              image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
            },
            { 
              title: "Airbnb reaches 1 billion guest arrivals", 
              date: "February 20, 2026",
              image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80"
            }
          ].map((news, index) => (
            <div key={index} className="rounded-xl overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow">
              <img src={news.image} alt={news.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <p className="text-sm text-gray-500 mb-2">{news.date}</p>
                <h2 className="text-xl font-semibold mb-3">{news.title}</h2>
                <a href="#" className="text-rose-500 font-semibold hover:underline">Read more →</a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Newsroom;
