import { FiHeart, FiMapPin } from "react-icons/fi";
import { LuBath, LuBedDouble, LuSquare } from "react-icons/lu";
import { Link } from "react-router";
import { useFavorite } from "~/context/FavoriteContext";
import type { Property } from "~/type";
import FeaturedCard from "../FeaturedCard";

const PropertyCard = ({
  property,
  listView,
}: {
  property: Property;
  listView: boolean;
}) => {
  const { favorites, toggleFavorite } = useFavorite();
  const saved = favorites.some((item) => item.id === property.id);

  const capitalizeName =
    property.propertyStatus.charAt(0).toUpperCase() +
    property.propertyStatus.slice(1);

  // const vertical = (
  //   <Link to={`/properties/${property.id}`}>
  //     <article className="bg-neutral-100 rounded-2xl overflow-hidden">
  //       {/* Property image */}
  //       <div className="relative">
  //         <img
  //           src={property.image || "/no-image.png"}
  //           alt={property.title}
  //           className="w-full h-72 lg:h-80 object-cover rounded-2xl"
  //         />

  //         <button
  //           type="button"
  //           aria-label={saved ? "Remove from favorites" : "Add to favorites"}
  //           aria-pressed={saved}
  //           onClick={(e) => {
  //             e.preventDefault();
  //             e.stopPropagation();
  //             toggleFavorite(property);
  //           }}
  //           className="absolute top-4 right-4 size-11 bg-white rounded-full flex items-center justify-center cursor-pointer hover:text-primary transition-colors"
  //         >
  //           <FiHeart
  //             className={`size-5 text-red-500 ${saved ? "fill-red-500" : ""}`}
  //           />
  //         </button>

  //         {/* Listing type */}
  //         <span className="absolute top-4 left-4 bg-white rounded-full px-4 py-2 text-xs font-medium">
  //           {property.listingType}
  //         </span>
  //       </div>

  //       {/* Property information */}
  //       <div className="p-5">
  //         <Link to="/properties/1">
  //           <h2 className="text-2xl font-semibold">{property.title}</h2>
  //         </Link>

  //         <div className="flex items-center gap-2 text-neutral-500 text-sm mt-2">
  //           <FiMapPin size={17} />
  //           <span>{property.location}</span>
  //         </div>

  //         <div className="flex items-baseline gap-2 mt-4">
  //           <p className="text-primary text-2xl font-bold">
  //             ₦{property.price.toLocaleString()}
  //           </p>
  //         </div>

  //         {/* Property specifications */}
  //         <div className="flex flex-wrap items-center gap-8 mt-5 text-sm">
  //           <div className="flex items-center gap-2">
  //             <LuBedDouble size={20} />
  //             <span>{property.bedrooms} Beds</span>
  //           </div>

  //           <div className="flex items-center gap-2">
  //             <LuBath size={20} />
  //             <span>{property.bathrooms} Baths</span>
  //           </div>

  //           <div className="flex items-center gap-2">
  //             <LuSquare size={18} />
  //             <span>
  //               {property.area} {property.areaUnit}{" "}
  //             </span>
  //           </div>
  //         </div>
  //       </div>
  //     </article>
  //   </Link>
  // );

  const horizontal = (
    <Link className=" md:static" to={`/properties/${property.documentId}`}>
      <article className="flex flex-row bg-neutral-100 rounded-2xl overflow-hidden">
        {/* Property image */}
        <div className="relative w-[45%] shrink-0">
          <img
            src={property.houseimage || "/no-image.png"}
            alt={property.title}
            className="w-full h-full object-cover rounded-2xl max-md:absolute max-md:inset-0 md:h-64"
          />

          <button
            type="button"
            aria-label={saved ? "Remove from favorites" : "Add to favorites"}
            aria-pressed={saved}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleFavorite(property);
            }}
            className="absolute top-4 right-4 size-11 bg-white rounded-full flex items-center justify-center cursor-pointer hover:text-primary transition-colors"
          >
            <FiHeart
              className={`size-5 text-red-500 ${saved ? "fill-red-500" : ""}`}
            />
          </button>

          {/* Listing type */}
          <span className="absolute top-5 left-4 bg-white rounded-full px-4 py-2 text-xs font-medium">
            {property.listingType}
          </span>
        </div>

        {/* Property information */}
        <div className="flex min-w-0 flex-1 flex-col justify-center wrap-break-word p-3 md:p-6">
          <div className="flex items-start justify-between gap-3">
            <h2 className="min-w-0 text-base font-semibold md:text-2xl">
              {property.title}
            </h2>
            <span className="shrink-0 rounded-full bg-white px-3 py-1.5 text-xs text-green-500 font-medium">
              {capitalizeName}
            </span>
          </div>

          {/* Location */}
          <div className="flex items-center gap-2 text-neutral-500 text-sm mt-2">
            <FiMapPin size={17} className="shrink-0" />
            <span className="min-w-0">{property.location}</span>
          </div>

          {/* Price */}
          <div className="mt-2 md:mt-4">
            <p className="text-primary text-base font-bold md:text-2xl">
              ₦{Number(property.price).toLocaleString("en-NG")}
            </p>
          </div>

          {/* Property specifications */}
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs md:mt-5 md:gap-6 md:text-sm">
            <div className="flex items-center gap-2">
              <LuBedDouble size={20} />
              <span>{property.bedrooms} Beds</span>
            </div>

            <div className="flex items-center gap-2">
              <LuBath size={20} />
              <span>{property.bathrooms} Baths</span>
            </div>

            <div className="flex items-center gap-2">
              <LuSquare size={18} />
              <span>
                {property.area} {property.areaUnit}
              </span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );

  return listView ? horizontal : <FeaturedCard feature={property} />;
};

export default PropertyCard;
