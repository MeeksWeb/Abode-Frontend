import { Link } from "react-router";

import { FiCalendar, FiChevronRight, FiHeart, FiMapPin } from "react-icons/fi";

import { useEffect, useState } from "react";
import { LuGem, LuHouse, LuUserRound } from "react-icons/lu";
import Modal from "~/components/Modal";
import PropertyFeatures from "~/components/property/PropertyFeatures";
import PropertySpecifications from "~/components/property/PropertySpecifications";
import { useFavorite } from "~/context/FavoriteContext";
import type { Property, StrapiProperty, StrapiResponse } from "~/type";
import type { Route } from "./+types";

export async function loader({ params }: Route.LoaderArgs) {
  const { id } = params as { id: string };
  const apiUrl = import.meta.env.VITE_API_URL;
  const imageUrl = import.meta.env.VITE_STRAPI_URL;

  const propertyRes = await fetch(
    `${apiUrl}/properties?filters[id][$eq]=${id}&populate=*`,
  );

  if (!propertyRes.ok) {
    throw new Response("Failed to fetch data", {
      status: !propertyRes.ok && propertyRes.status,
    });
  }

  const propertyJson: StrapiResponse<StrapiProperty> = await propertyRes.json();

  const propertyData = propertyJson.data[0];
  if (!propertyData) {
    throw new Response("Project not found", { status: 404 });
  }

  const property = {
    id: propertyData.id,
    documentId: propertyData.documentId,
    title: propertyData.title,
    slug: propertyData.slug,
    description: propertyData.description,
    price: propertyData.price,
    currency: propertyData.currency,
    pricePeriod: propertyData.pricePeriod,
    location: propertyData.locationName,
    locationId: propertyData.locationId,
    city: propertyData.city,
    bedrooms: propertyData.bedrooms,
    bathrooms: propertyData.bathrooms,
    area: propertyData.area,
    areaUnit: propertyData.areaUnit,
    propertyType: propertyData.propertyType,
    listingType: propertyData.listingType,
    featured: propertyData.featured,
    trending: propertyData.trending,
    houseimage: propertyData.houseimage?.url ?? "/no-image.jpg",
    images: propertyData.images,
    amenities: propertyData.amenities,
    propertyStatus: propertyData.propertyStatus,
    date: propertyData.date,
    yearBuilt: propertyData.yearBuilt,
    condition: propertyData.condition,
    parkingSpaces: propertyData.parkingSpaces,
    agent: propertyData.agent
      ? {
          ...propertyData.agent,
          location: propertyData.agent.location ?? "",
          image: propertyData.agent.image
            ? `${propertyData.agent.image}`
            : "/no-image.png",
        }
      : null,
    agentId: propertyData.agent?.id ?? 0,
    locationDetails: propertyData.location
      ? {
          ...propertyData.location,
          cityimage: propertyData.location.cityimage?.url ?? "/no-image.png",
        }
      : null,
  };

  return { property };
}

type PropertyProps = {
  loaderData: {
    property: Property;
    // agents: Agent[];
  };
};
const details = ({ loaderData }: PropertyProps) => {
  const { property } = loaderData;

  const agent = property.agent;
  const [displayImage, setDisplayImage] = useState(property.houseimage);
  const { favorites, toggleFavorite } = useFavorite();
  const saved = favorites.some((favorite) => favorite.id === property.id);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // prevent background scrolling
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isModalOpen]);

  return (
    <main>
      <div className="flex items-center gap-3 text-sm text-neutral-500 mb-8">
        <Link to="/">Home</Link>

        <FiChevronRight size={16} />

        <Link to="/properties">Properties</Link>

        <FiChevronRight size={16} />

        <span className="text-neutral-900">Property Details</span>
      </div>

      {/* Property gallery and information */}
      <section className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-10">
        {/* Image gallery */}
        <div>
          <div className="relative">
            {/* Main image */}
            <img
              src={displayImage}
              alt={property.title}
              className="w-full h-80 lg:h-120 object-cover rounded-2xl"
            />

            {/* Favourite button */}
            <button
              type="button"
              aria-label={saved ? "Remove from favorites" : "Add to favorites"}
              aria-pressed={saved}
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                toggleFavorite(property);
              }}
              className="absolute top-4 right-4 size-12 bg-white rounded-full flex items-center justify-center cursor-pointer hover:text-primary"
            >
              <FiHeart
                className={`size-5 text-red-500 ${saved ? "fill-red-500" : ""}`}
              />
            </button>
          </div>

          {/* Image thumbnails */}
          <div className="grid grid-cols-5 gap-3 mt-4">
            {property.images.map((prop) => (
              <button
                key={prop}
                type="button"
                onClick={() => setDisplayImage(prop)}
                className={`rounded-xl transition-all overflow-hidden cursor-pointer ${
                  prop === displayImage ? "ring-2 ring-primary" : ""
                }`}
              >
                <img
                  src={prop || "/no-image.png"}
                  alt={property.title}
                  className="w-full h-24 object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Property information */}
        <div className="flex flex-col items-start justify-center">
          <span className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
            {property.listingType === "BUY" ? "For Sale" : "For Rent"}
          </span>

          <h1 className="text-4xl lg:text-5xl font-semibold leading-tight mt-5">
            {property.title}
          </h1>

          <div className="flex items-center gap-2 text-neutral-500 mt-4">
            <FiMapPin size={22} />
            <span>{property.location}</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline flex-wrap gap-2 mt-8">
            <h2 className="text-3xl lg:text-4xl font-bold">
              ₦{Number(property.price).toLocaleString("en-NG")}
            </h2>

            {property.listingType === "RENT" && (
              <span className="text-neutral-500">
                / {property.pricePeriod || "year"}
              </span>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex flex-col gap-3 w-full mt-10">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="flex items-center justify-center gap-3 bg-primary text-white h-14 rounded-xl font-medium cursor-pointer hover:bg-primary/90 transition-colors"
            >
              <FiCalendar size={22} />
              Schedule a Visit
            </button>
          </div>
          {isModalOpen && (
            <Modal
              setIsModalOpen={setIsModalOpen}
              property={property}
              agent={agent}
            />
          )}

          {/* Listing agent */}
          {agent && (
            <Link
              to="/agents"
              className="mt-5 flex w-full items-center gap-3 rounded-xl bg-neutral-100 p-4 hover:bg-neutral-200 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {agent.image ? (
                <img
                  src={agent.image}
                  alt=""
                  className="size-12 shrink-0 rounded-full object-cover"
                />
              ) : (
                <LuUserRound
                  size={24}
                  className="shrink-0 text-primary"
                  aria-hidden="true"
                />
              )}
              <span className="min-w-0 flex-1">
                <span className="block text-xs text-neutral-600">
                  Listed by
                </span>
                <span className="block font-semibold">{agent.name}</span>
                {agent.bio && (
                  <span className="mt-0.5 block text-sm text-neutral-600">
                    {agent.bio}
                  </span>
                )}
              </span>
              <FiChevronRight
                size={18}
                className="shrink-0 text-primary"
                aria-hidden="true"
              />
            </Link>
          )}
        </div>
      </section>

      {/* Overview and key details */}
      <section className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-10 mt-14">
        {/* Property overview */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Overview</h2>

          <p className="text-neutral-600 leading-relaxed">
            {property.description}
          </p>

          {/* Property specifications */}
          <PropertySpecifications property={property} />
        </div>

        {/* Key details */}
        <div className="bg-neutral-50 rounded-2xl p-6">
          <h2 className="text-2xl font-semibold mb-6">Key details</h2>

          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <LuHouse size={22} />
                <span className="text-neutral-600">Property type</span>
              </div>

              <span className="font-medium">{property.propertyType}</span>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <FiCalendar size={22} />
                <span className="text-neutral-600">Year built</span>
              </div>

              <span className="font-medium">{property.yearBuilt}</span>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <LuGem size={22} />
                <span className="text-neutral-600">Condition</span>
              </div>

              <span className="font-medium">{property.condition}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Property features */}
      <PropertyFeatures />
    </main>
  );
};

export default details;
