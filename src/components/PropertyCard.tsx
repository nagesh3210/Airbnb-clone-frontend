import Image from "next/image";
import Link from "next/link";

interface PropertyCardProps {
  slug: string;
  title: string;
  location: string;
  image: string;
  price: number;
}

export default function PropertyCard({
  slug,
  title,
  location,
  image,
  price,
}: PropertyCardProps) {
  return (
    <Link
      href={`/properties/${slug}`}
      className="col-span-1 cursor-pointer group"
    >
      <div className="flex flex-col gap-2 w-full">

        <div
          className="
            aspect-square
            w-full
            relative
            overflow-hidden
            rounded-xl
          "
        >

          <Image
            fill
            className="
              object-cover
              h-full
              w-full
              group-hover:scale-110
              transition
              duration-300
            "
            src={image}
            alt={title}
          />

        </div>

        <div className="font-semibold text-lg">
          {title}
        </div>

        <div className="text-neutral-500">
          {location}
        </div>

        <div className="font-semibold">
          ₹ {price} night
        </div>

      </div>
    </Link>
  );
}