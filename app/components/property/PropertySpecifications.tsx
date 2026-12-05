import { LuBath, LuBedDouble, LuCarFront, LuSquare } from "react-icons/lu";
import type { Property } from "~/type";

const PropertySpecifications = ({ property }: { property: Property }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8">
      <div className="flex items-center gap-3 bg-neutral-50 rounded-xl p-4">
        <LuBedDouble size={26} />

        <div>
          <p className="text-lg font-semibold">{property.bedrooms}</p>
          <p className="text-xs text-neutral-500">Bedrooms</p>
        </div>
      </div>

      <div className="flex items-center gap-3 bg-neutral-50 rounded-xl p-4">
        <LuBath size={26} />

        <div>
          <p className="text-lg font-semibold">{property.bathrooms}</p>
          <p className="text-xs text-neutral-500">Bathrooms</p>
        </div>
      </div>

      <div className="flex items-center gap-3 bg-neutral-50 rounded-xl p-4">
        <LuSquare size={26} />

        <div>
          <p className="text-lg font-semibold">
            {property.area} {property.areaUnit}
          </p>
          <p className="text-xs text-neutral-500">Property Area</p>
        </div>
      </div>

      <div className="flex items-center gap-3 bg-neutral-50 rounded-xl p-4">
        <LuCarFront size={26} />

        <div>
          <p className="text-lg font-semibold">{property.parkingSpaces}</p>
          <p className="text-xs text-neutral-500">Car Spaces</p>
        </div>
      </div>
    </div>
  );
};

export default PropertySpecifications;
