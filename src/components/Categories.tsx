import {
  FaMountain,
  FaWater,
  FaSnowflake,
} from "react-icons/fa";

import {
  GiIsland,
  GiCaveEntrance,
} from "react-icons/gi";

const categories = [
  {
    label: "Beach",
    icon: FaWater,
  },
  {
    label: "Mountain",
    icon: FaMountain,
  },
  {
    label: "Arctic",
    icon: FaSnowflake,
  },
  {
    label: "Island",
    icon: GiIsland,
  },
  {
    label: "Cave",
    icon: GiCaveEntrance,
  },
];

export default function Categories() {
  return (
    <div className="flex flex-row items-center justify-center gap-10 overflow-x-auto py-4">
      {categories.map((item) => (
        <div
          key={item.label}
          className="flex flex-col items-center gap-2 cursor-pointer text-neutral-500 hover:text-black transition"
        >
          <item.icon size={26} />

          <div className="text-sm font-medium">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}