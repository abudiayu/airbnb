import FeaturedDestinations from "./FeaturedDestinations";
import HorizontalListings from "./HorizontalListings";
import { listings } from "../data/listings";
import { 
  featuredHotels, 
  londonListings, 
  romeListings, 
  dubaiListings, 
  budapestListings,
  capeTownListings,
  milanListings
} from "../data/collections";

const Listings = () => {
  return (
    <>
      {/* Featured Hotels in Paris - Horizontal Scroll */}
      <HorizontalListings
        title="Featured hotels in Paris"
        listings={featuredHotels}
        showSeeAll={true}
      />

      {/* Available Next Month in London - Horizontal Scroll */}
      <HorizontalListings
        title="Available next month in London"
        listings={londonListings}
        showSeeAll={true}
      />

      {/* Stay in Rome - Horizontal Scroll */}
      <HorizontalListings
        title="Stay in Rome"
        listings={romeListings}
        showSeeAll={true}
      />

      {/* Available Next Month in Dubai - Horizontal Scroll */}
      <HorizontalListings
        title="Available next month in Dubai"
        listings={dubaiListings}
        showSeeAll={true}
      />

      {/* Stay in Budapest - Horizontal Scroll */}
      <HorizontalListings
        title="Stay in Budapest"
        listings={budapestListings}
        showSeeAll={true}
      />

      {/* Popular Homes in Cape Town - Horizontal Scroll */}
      <HorizontalListings
        title="Popular homes in Cape Town"
        listings={capeTownListings}
        showSeeAll={true}
      />

      {/* Check Out Homes in Milan - Horizontal Scroll */}
      <HorizontalListings
        title="Check out homes in Milan"
        listings={milanListings}
        showSeeAll={true}
      />

      {/* Popular Homes in Paris - Horizontal Scroll */}
      <HorizontalListings
        title="Popular homes in Paris"
        listings={listings}
        showSeeAll={true}
      />

      {/* Featured Destinations Section */}
      <FeaturedDestinations />
    </>
  );
};

export default Listings;
