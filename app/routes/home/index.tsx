import { useState } from "react";
import About from "~/components/About";
import BrowseCities from "~/components/BrowseCities";
import Featured from "~/components/Featured";
import HeroSection from "~/components/HeroSection";
import Trending from "~/components/Trending";
import type { Property } from "~/type";
import type { Route } from "./+types";

export async function loader({ request }: Route.LoaderArgs): Promise<{
  properties: Property[];
}> {
  const apiUrl = import.meta.env.VITE_API_URL;

  const res = await fetch(`${apiUrl}/properties`);
  const data = await res.json();

  return { properties: data };
}

const HomePage = ({ loaderData }: Route.ComponentProps) => {
  const [listingType, setListingType] = useState("BUY");

  const { properties } = loaderData;
  return (
    <>
      <HeroSection listingType={listingType} setListingType={setListingType} />
      <About />
      <Featured properties={properties} />
      <BrowseCities properties={properties} />
      <Trending properties={properties} />
    </>
  );
};

export default HomePage;
