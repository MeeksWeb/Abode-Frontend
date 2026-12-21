import { FiArrowUpRight, FiArrowRight } from "react-icons/fi";
import { Link } from "react-router";
import type { Location, Property } from "~/type";
import CityCard from "./CityCard";


const BrowseCities = ({
  properties,
  locations,
}: {
  // The home loader maps Strapi records into this shared app property shape.
  properties: Property[];
  locations: Location[];
}) => {
  const cityImage = (city: string) =>
    locations.find((location) => location.city === city)?.cityimage ??
    "/no-image.png";
  const lagos = properties.filter(
    (property) => property.city === "Lagos",
  ).length;
  const abuja = properties.filter(
    (property) => property.city === "Abuja",
  ).length;
  const portHarcourt = properties.filter(
    (property) => property.city === "Port Harcourt",
  ).length;
  const ibadan = properties.filter(
    (property) => property.city === "Ibadan",
  ).length;
  const enugu = properties.filter(
    (property) => property.city === "Enugu",
  ).length;

  return (
    <section className="max-w-8xl mx-auto p-8 md:p-16">
      {/* Section heading */}
      <div className="flex items-center justify-between mb-10">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
          Browse by cities
        </h2>

        <Link
          to="/cities"
          className="hidden sm:flex items-center gap-3 bg-primary text-white rounded-full px-5 py-3 text-sm font-medium hover:bg-primary/90 transition-all"
        >
          Explore All Cities
          <FiArrowRight size={20} />
        </Link>
      </div>

      {/* Cities grid */}
      <div  className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:h-144 lg:grid-cols-[1.45fr_1fr_1fr] lg:grid-rows-2">


        {/* Featured city */}
        <Link
          to="/properties?city=Lagos"
          className="relative h-105 md:h-150 lg:col-span-1 lg:row-span-2 lg:h-full rounded-2xl overflow-hidden group"
        >
          <img
            src={cityImage("Lagos")}
            alt="Lagos city"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />

          <div className="absolute bottom-0 left-0 p-6 md:p-10 text-white">
            <h3 className="text-3xl md:text-4xl font-semibold">Lagos</h3>
            <p className="text-white/80 mt-3">{lagos} Properties</p>
          </div>
          <div className="absolute bottom-11 right-5 size-10 rounded-full bg-white flex items-center justify-center text-neutral-900 group-hover:bg-primary group-hover:text-white transition-colors">
            <FiArrowUpRight size={20} />
          </div>
        </Link>


        {/* Other cities */}
        <CityCard cityImage={cityImage} cityName="Abuja" cityCount={abuja} />
        <CityCard
          cityImage={cityImage}
          cityName="Port Harcourt"
          cityCount={portHarcourt}
        />
        <CityCard cityImage={cityImage} cityName="Ibadan" cityCount={ibadan} />
        <CityCard cityImage={cityImage} cityName="Enugu" cityCount={enugu} />
      </div>

      {/* Mobile explore button */}
      <Link
        to="/cities"
        className="sm:hidden flex items-center justify-center gap-3 bg-primary hover:bg-primary/90 transition-all text-white rounded-full px-6 py-4 mt-6 text-sm font-medium"
      >
        Explore All Cities
        <FiArrowRight size={20} />
      </Link>
    </section>
  );
};

export default BrowseCities;
