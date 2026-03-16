import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HorizontalListings from "../components/HorizontalListings";
import { serviceCategories } from "../data/services";

const toListingShape = (svc) => ({
  id: svc.id,
  title: svc.title,
  location: svc.host,
  image: svc.image,
  images: [svc.image],
  price: svc.price,
  rating: svc.rating,
  reviews: svc.reviews,
  date: svc.priceUnit === "group" ? "per group" : "per guest",
  isSuperhost: svc.isSuperhost,
});

const Services = () => {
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

      {serviceCategories.map((group) => (
        <HorizontalListings
          key={group.category}
          title={group.category}
          listings={group.items.map(toListingShape)}
          showSeeAll={true}
          modalType="service"
        />
      ))}

      <Footer />
    </div>
  );
};

export default Services;
