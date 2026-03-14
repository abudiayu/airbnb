import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HorizontalListings from "../components/HorizontalListings";
import { services } from "../data/services";

// Map services to the shape PropertyCard expects
const toListingShape = (svc) => ({
  id: svc.id,
  title: svc.description,
  location: svc.title,
  image: svc.image,
  images: [svc.image],
  price: svc.price,
  rating: svc.rating,
  reviews: svc.reviews,
  date: "per session",
  isSuperhost: false,
});

const Services = () => {
  const listings = services.map(toListingShape);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <div className="bg-gradient-to-b from-gray-50 to-white pt-8 pb-6">
        <div className="max-w-[2520px] mx-auto px-10 sm:px-12 lg:px-16">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold mb-2">Services</h1>
          <p className="text-lg sm:text-xl text-gray-600">Book services to make your stay even better</p>
        </div>
      </div>

      {/* Listings — same horizontal scroll as Home */}
      <HorizontalListings
        title="Available Services"
        listings={listings}
        showSeeAll={false}
      />

      <Footer />
    </div>
  );
};

export default Services;
