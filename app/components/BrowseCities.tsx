import { FiArrowRight } from "react-icons/fi";
import { Link } from "react-router";
import type { Property } from "~/type";

const BrowseCities = ({ properties }: { properties: Property[] }) => {
  const lagos = properties.filter(
    (property) => property.city === "Lagos",
  ).length;
  const abuja = properties.filter(
    (property) => property.city === "Abuja",
  ).length;
  const portHarcourt = properties.filter(
    (property) => property.city === "PortHarcourt",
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
          to="/properties"
          className="hidden sm:flex items-center gap-3 bg-primary text-white rounded-full px-5 py-3 text-sm font-medium hover:bg-primary/90 transition-all"
        >
          Explore All Cities
          <FiArrowRight size={20} />
        </Link>
      </div>

      {/* Cities grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:h-144 lg:grid-cols-[1.45fr_1fr_1fr] lg:grid-rows-2">
        {/* Featured city */}
        <Link
          to="/properties?city=Lagos"
          className="relative h-105 md:h-150 lg:col-span-1 lg:row-span-2 lg:h-full rounded-2xl overflow-hidden group"
        >
          <img
            src="/lagos.jpg"
            alt="Lagos city"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />

          <div className="absolute bottom-0 left-0 p-6 md:p-10 text-white">
            <h3 className="text-3xl md:text-4xl font-semibold">Lagos</h3>
            <p className="text-white/80 mt-3">{lagos} Properties</p>
          </div>
        </Link>

        {/* Abuja */}
        <Link
          to="/properties?city=Abuja"
          className="relative h-105 md:h-150 lg:h-full rounded-2xl overflow-hidden group"
        >
          <img
            src="/abuja.jpg"
            alt="Abuja city"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-linear-to-t from-black/75 via-transparent to-transparent" />

          <div className="absolute bottom-0 left-0 p-6 text-white">
            <h3 className="text-xl font-medium">Abuja</h3>
            <p className="text-white/80 mt-2 text-sm">{abuja} Properties</p>
          </div>
        </Link>

        {/* Port Harcourt */}
        <Link
          to="/properties?city=PortHarcourt"
          className="relative h-105 md:h-150 lg:h-full rounded-2xl overflow-hidden group"
        >
          <img
            src="/ph.jpg"
            alt="Port Harcourt city"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-linear-to-t from-black/75 via-transparent to-transparent" />

          <div className="absolute bottom-0 left-0 p-6 text-white">
            <h3 className="text-xl font-medium">Port Harcourt</h3>
            <p className="text-white/80 mt-2 text-sm">
              {portHarcourt} Properties
            </p>
          </div>
        </Link>

        {/* Ibadan */}
        <Link
          to="/properties?city=Ibadan"
          className="relative h-105 md:h-150 lg:h-full rounded-2xl overflow-hidden group"
        >
          <img
            src="/ibadan.jpg"
            alt="Ibadan city"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-linear-to-t from-black/75 via-transparent to-transparent" />

          <div className="absolute bottom-0 left-0 p-6 text-white">
            <h3 className="text-xl font-medium">Ibadan</h3>
            <p className="text-white/80 mt-2 text-sm">{ibadan} Properties</p>
          </div>
        </Link>

        {/* Benin City */}
        <Link
          to="/properties?city=Enugu"
          className="relative h-105 md:h-150 lg:h-full rounded-2xl overflow-hidden group"
        >
          <img
            src="/enugu.jpg"
            alt="Enugu"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-linear-to-t from-black/75 via-transparent to-transparent" />

          <div className="absolute bottom-0 left-0 p-6 text-white">
            <h3 className="text-xl font-medium">Enugu</h3>
            <p className="text-white/80 mt-2 text-sm">{enugu} Properties</p>
          </div>
        </Link>
      </div>

      {/* Mobile explore button */}
      <Link
        to="/properties"
        className="sm:hidden flex items-center justify-center gap-3 bg-primary hover:bg-primary/90 transition-all text-white rounded-full px-6 py-4 mt-6 text-sm font-medium"
      >
        Explore All Cities
        <FiArrowRight size={20} />
      </Link>
    </section>
  );
};

export default BrowseCities;
