import { useState } from "react";
import PropertyCard from "./PropertyCard";
import FeaturedCollection from "./FeaturedCollection";
import FeaturedDestinations from "./FeaturedDestinations";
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
      {/* Featured Hotels Collection */}
      <FeaturedCollection
        title="Featured hotels in Paris"
        subtitle="A collection of independent and handpicked hotels"
        listings={featuredHotels}
        id="featured-hotels"
      />

      {/* Available Next Month in London */}
      <FeaturedCollection
        title="Available next month in London"
        subtitle="Book homes available next month in London"
        listings={londonListings}
        id="london-next-month"
      />

      {/* Stay in Rome */}
      <FeaturedCollection
        title="Stay in Rome"
        subtitle="Curated apartments and hotels in Rome"
        listings={romeListings}
        id="stay-rome"
      />

      {/* Available Next Month in Dubai */}
      <FeaturedCollection
        title="Available next month in Dubai"
        subtitle="Best stays for next month in Dubai"
        listings={dubaiListings}
        id="dubai-next-month"
      />

      {/* Stay in Budapest */}
      <FeaturedCollection
        title="Stay in Budapest"
        subtitle="Cozy apartments in Budapest"
        listings={budapestListings}
        id="stay-budapest"
      />

      {/* Popular Homes in Cape Town */}
      <FeaturedCollection
        title="Popular homes in Cape Town"
        subtitle="Explore top-rated homes in Cape Town"
        listings={capeTownListings}
        id="popular-cape-town"
      />

      {/* Check Out Homes in Milan */}
      <FeaturedCollection
        title="Check out homes in Milan"
        subtitle="Trendy and stylish Milan stays"
        listings={milanListings}
        id="homes-milan"
      />

      {/* Popular Homes in Paris */}
      <FeaturedCollection
        title="Popular homes in Paris"
        subtitle="Discover unique stays with great reviews"
        listings={listings}
        id="popular-paris"
      />

      {/* Featured Destinations Section */}
      <FeaturedDestinations />
    </>
  );
};

export default Listings;
