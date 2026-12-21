import { FiHeart, FiMapPin } from "react-icons/fi";
import { LuBath, LuBedDouble, LuSquare } from "react-icons/lu";
import { Link } from "react-router";
import { useFavorite } from "~/context/FavoriteContext";
import type { Property } from "~/type";

const FeaturedCard = ({ feature }: { feature: Property }) => {
  const { favorites, toggleFavorite } = useFavorite();
  const saved = favorites.some((favorite) => favorite.id === feature.id);

  const status = feature.propertyStatus || "available";
  const capitalizeName = status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <>
      {/* Property card Vertical */}
      <Link to={`/properties/${feature.id}`}>
        <article className="bg-neutral-100/70 hover:bg-neutral-100 rounded-2xl overflow-hidden">
          {/* Property image */}

          <div className="relative">
            <img
              src={feature.houseimage || "/no-image.png"}
              alt={feature.title}
              className="w-full h-60 object-cover rounded-2xl"
            />

            {/* Favourite button */}
            <button
              type="button"
              aria-label={saved ? "Remove from favorites" : "Add to favorites"}
              aria-pressed={saved}
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                toggleFavorite(feature);
              }}
              className="absolute top-3 right-3 bg-white size-10 rounded-full flex items-center justify-center cursor-pointer transition-colors"
            >
              <FiHeart
                className={`size-5 text-red-500 ${saved ? "fill-red-500" : ""}`}
              />
            </button>

            {/* Listing type */}
            <span className="absolute top-4 left-4 bg-white rounded-full px-4 py-2 text-xs font-medium">
              {feature.listingType}
            </span>
          </div>

          {/* Property information */}
          <div className="p-4">
            <div className="flex items-start justify-between gap-3">
              <h3 className="min-w-0 text-xl font-semibold">{feature.title}</h3>
              <span className="shrink-0 rounded-full bg-white px-3 py-1.5 text-xs text-green-500 font-medium">
                {capitalizeName}
              </span>
            </div>

            {/* Location */}
            <div className="flex items-center gap-2 text-neutral-500 text-sm mt-2">
              <FiMapPin size={16} />
              <span>{feature.location}</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-1 mt-3">
              <h4 className="text-primary text-xl font-bold">
                ₦{Number(feature.price).toLocaleString("en-NG")}
              </h4>
            </div>

            {/* Property specifications */}
            <div className="flex items-center justify-between gap-3 flex-wrap mt-4 text-sm">
              <div className="flex items-center gap-2">
                <LuBedDouble size={18} />
                <span>{feature.bedrooms} Beds</span>
              </div>

              <div className="flex items-center gap-2">
                <LuBath size={18} />
                <span>{feature.bathrooms} Baths</span>
              </div>

              <div className="flex items-center gap-2">
                <LuSquare size={17} />
                <span>
                  {feature.area} {feature.areaUnit}
                </span>
              </div>
            </div>
          </div>
        </article>
      </Link>
    </>
  );
};

export default FeaturedCard;
