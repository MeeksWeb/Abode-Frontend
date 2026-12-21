import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import { Link } from "react-router";
import CityCard from "~/components/CityCard";
import type {
  Location,
  StrapiLocation,
  StrapiProperty,
  StrapiResponse,
} from "~/type";
import type { Route } from "./+types";

export async function loader({ request }: Route.LoaderArgs): Promise<{
  locations: Location[];
  properties: Pick<StrapiProperty, "city">[];
}> {
  const apiUrl = import.meta.env.VITE_API_URL;
  const [locaRes, propRes] = await Promise.all([
    fetch(`${apiUrl}/locations`),
    fetch(`${apiUrl}/properties`),
  ]);

  const locationsJson: StrapiResponse<StrapiLocation> = await locaRes.json();
  const propertiesJson: StrapiResponse<StrapiProperty> = await propRes.json();

  const locations = locationsJson.data.map((location) => ({
    ...location,
  }));

  const properties = propertiesJson.data.map((property) => ({
    ...property,
  }));

  return { locations, properties };
}

const index = ({ loaderData }: Route.ComponentProps) => {
  const { locations, properties } = loaderData;
  const [search, setSearch] = useState("");
  const cityImage = (city: string) => {
    const foundLocation = locations.find((location) => location.city === city);

    const image = foundLocation?.image || "/no-image.png";
    return image;
  };

  const allLocations = [...new Set(locations.map((location) => location.city))];

  const searchResult = allLocations.filter((locations) => {
    const check = locations.toLowerCase().includes(search.toLowerCase().trim());
    return check;
  });

  return (
    <main className="bg-white min-h-screen">
      {/* Hero section */}
      <section className=" pb-12">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-neutral-900">
            Find your place in the right city.
          </h1>

          <p className="text-neutral-500 text-base md:text-lg mt-5 leading-relaxed max-w-xl">
            Explore properties across Nigeria's most sought-after cities.
            Discover the neighbourhood that feels like home.
          </p>
        </div>

        {/* Search */}
        <div className="mt-10 max-w-2xl">
          <div className="flex items-center gap-3 bg-neutral-100 rounded-xl px-5 py-4">
            <FiSearch className="text-neutral-500 size-5" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search for a city or location..."
              className="bg-transparent outline-none w-full text-sm placeholder:text-neutral-400"
            />
          </div>
        </div>
      </section>

      {/* Cities section */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-semibold text-neutral-900">
              Explore cities
            </h2>
            <p className="text-neutral-500 text-sm mt-2">
              Discover properties in different locations.
            </p>
          </div>

          <p className="text-sm text-neutral-500  ">
            <span className="text-primary text-md font-bold ">
              {searchResult.length}
            </span>
            {searchResult.length > 1 ? " cities" : " city"}
          </p>
        </div>

        {/* Cities grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {searchResult.map((cityName) => {
            const cityCount = properties.filter(
              (property) => property.city === cityName,
            ).length;

            return (
              <CityCard
                key={cityName}
                cityImage={cityImage}
                cityName={cityName}
                cityCount={cityCount}
                className="h-72 md:h-80"
              />
            );
          })}
        </div>

        {/* Fallback */}
        {searchResult.length === 0 && (
          <div className="col-span-full text-center py-20">
            <h2 className="text-2xl font-semibold">No city found</h2>

            <p className="text-neutral-500 mt-2">Try adjusting your search.</p>

            <Link
              to="/cities"
              className="inline-block bg-primary text-white px-6 py-3 rounded-lg mt-6"
            >
              <button onClick={() => setSearch("")}>View all cities</button>
            </Link>
          </div>
        )}
      </section>
    </main>
  );
};

export default index;
