import { useState } from "react";
import About from "~/components/About";
import BrowseCities from "~/components/BrowseCities";
import Featured from "~/components/Featured";
import HeroSection from "~/components/HeroSection";
import Trending from "~/components/Trending";
import type { Location, Property } from "~/type";
import type { Route } from "./+types";

export async function loader({ request }: Route.LoaderArgs): Promise<{
  properties: Property[];
  locations: Location[];
}> {
  const apiUrl = import.meta.env.VITE_API_URL;

  const [propertiesRes, locationsRes] = await Promise.all([
    fetch(`${apiUrl}/properties`),
    fetch(`${apiUrl}/locations`),
  ]);
  const [properties, locations] = await Promise.all([
    propertiesRes.json(),
    locationsRes.json(),
  ]);

  return { properties, locations };
}

const HomePage = ({ loaderData }: Route.ComponentProps) => {
  const [listingType, setListingType] = useState("BUY");

  const { properties, locations } = loaderData;
  return (
    <>
      <HeroSection listingType={listingType} setListingType={setListingType} />
      <About />
      <Featured properties={properties} />
      <BrowseCities properties={properties} locations={locations} />
      <Trending properties={properties} />
    </>
  );
};

export default HomePage;
