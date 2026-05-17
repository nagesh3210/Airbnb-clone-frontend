import { properties } from "@/data/properties";

import Image from "next/image";

import Navbar from "@/components/Navbar";

interface PropertyPageProps {
  params: {
    slug: string;
  };
}

export default function PropertyPage({
  params,
}: PropertyPageProps) {

  const property = properties.find(
    (item) => item.slug === params.slug
  );

  if (!property) {
    return <div>Property not found</div>;
  }

  return (
    <div>

      <Navbar />

      <div className="pt-52 max-w-7xl mx-auto px-10">

        <h1 className="text-4xl font-bold mb-6">
          {property.title}
        </h1>

        <div
          className="
            relative
            w-full
            h-[400px]
            overflow-hidden
            rounded-xl
            mb-8
          "
        >

          <Image
            fill
            src={property.image}
            alt={property.title}
            className="object-cover"
          />

        </div>

        <div className="grid grid-cols-1 md:grid-cols-7 gap-10">

          <div className="md:col-span-5">

            <h2 className="text-2xl font-semibold mb-4">
              Entire place in {property.location}
            </h2>

            <p className="text-neutral-600 leading-7">
              Beautiful Airbnb property with modern amenities,
              peaceful environment, and luxury stay experience.
            </p>

          </div>

          <div
            className="
              md:col-span-2
              border
              rounded-xl
              p-6
              shadow-md
              h-fit
            "
          >

            <div className="text-2xl font-bold mb-4">
              ₹ {property.price}
            </div>

            <button
              className="
                w-full
                bg-rose-500
                text-white
                py-3
                rounded-lg
                font-semibold
                hover:bg-rose-600
                transition
              "
            >
              Reserve
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}