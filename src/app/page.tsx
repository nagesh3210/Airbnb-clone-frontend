import Navbar from "@/components/Navbar";
import PropertyCard from "@/components/PropertyCard";

import { properties } from "@/data/properties";


export default function Home() {
  return (
    
      <div>
        <Navbar />

        <div
        className="
          pt-52
          px-10
          grid
          grid-cols-1
          sm:grid-cols-2
          md:grid-cols-3
          lg:grid-cols-4
          gap-8
        "
      >

        {properties.map((property) => (
          <PropertyCard
            key={property.id}
            title={property.title}
            slug={property.slug}
            location={property.location}
            image={property.image}
            price={property.price}
          />
        ))}

      </div>
      </div>
    
  );
}
