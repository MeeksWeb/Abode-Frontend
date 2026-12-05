import { Link } from "react-router";

import { FiCalendar, FiChevronRight, FiHeart, FiMapPin } from "react-icons/fi";

import { useState } from "react";
import {
  LuBath,
  LuBedDouble,
  LuCarFront,
  LuCookingPot,
  LuDoorOpen,
  LuGem,
  LuHouse,
  LuShieldCheck,
  LuSquare,
  LuUserRound,
  LuWaves,
} from "react-icons/lu";
import { agents } from "~/data/db.json";
import type { Property } from "~/type";
import type { Route } from "./+types";

export async function loader({ params }: Route.LoaderArgs) {
  const { id } = params as { id: string };
  const apiUrl = import.meta.env.VITE_API_URL;

  const res = await fetch(`${apiUrl}/properties/${id}`);
  const property: Property = await res.json();

  return { property };
}

type PropertyProps = {
  loaderData: {
    property: Property;
  };
};
const details = ({ loaderData }: PropertyProps) => {
  const { property } = loaderData;
  const agent = agents.find(({ id }) => id === property.agentId);
  const [displayImage, setDisplayImage] = useState(property.image);

  return (
    <main className="max-w-7xl mx-auto py-10">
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
              src={displayImage || "/no-image.png"}
              alt={property.title}
              className="w-full h-80 lg:h-120 object-cover rounded-2xl"
            />

            {/* Favourite button */}
            <button
              type="button"
              aria-label="Save property"
              className="absolute top-4 right-4 size-12 bg-white rounded-full flex items-center justify-center cursor-pointer hover:text-primary"
            >
              <FiHeart size={24} />
            </button>
          </div>

          {/* Image thumbnails */}
          <div className="grid grid-cols-5 gap-3 mt-4">
            {property.images.map((prop) => (
              <button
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
              ₦{property.price.toLocaleString()}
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
              className="flex items-center justify-center gap-3 bg-primary text-white h-14 rounded-xl font-medium cursor-pointer hover:bg-primary/90 transition-colors"
            >
              <FiCalendar size={22} />
              Schedule a Visit
            </button>
          </div>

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
                <p className="text-lg font-semibold">
                  {property.parkingSpaces}
                </p>
                <p className="text-xs text-neutral-500">Car Spaces</p>
              </div>
            </div>
          </div>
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
      <section className="mt-14">
        <h2 className="text-2xl font-semibold mb-6">Features</h2>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="flex items-center gap-4">
            <div className="size-12 bg-neutral-100 rounded-xl flex items-center justify-center">
              <LuCookingPot size={24} />
            </div>
            <span>Fitted Kitchen</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="size-12 bg-neutral-100 rounded-xl flex items-center justify-center">
              <LuBedDouble size={24} />
            </div>
            <span>En-suite Bedrooms</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="size-12 bg-neutral-100 rounded-xl flex items-center justify-center">
              <LuWaves size={24} />
            </div>
            <span>Swimming Pool</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="size-12 bg-neutral-100 rounded-xl flex items-center justify-center">
              <LuDoorOpen size={24} />
            </div>
            <span>Balcony</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="size-12 bg-neutral-100 rounded-xl flex items-center justify-center">
              <LuShieldCheck size={24} />
            </div>
            <span>24/7 Security</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="size-12 bg-neutral-100 rounded-xl flex items-center justify-center">
              <LuCarFront size={24} />
            </div>
            <span>Ample Parking</span>
          </div>
        </div>
      </section>
    </main>
  );
};

export default details;
