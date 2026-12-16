import { useState } from "react";
import About from "~/components/About";
import Agents from "~/components/Agents";
import BrowseCities from "~/components/BrowseCities";
import Featured from "~/components/Featured";
import HeroSection from "~/components/HeroSection";
import HomeCTA from "~/components/HomeCTA";
import HowItWorks from "~/components/HowItWorks";
import Trending from "~/components/Trending";
import type { Agent, Location, Property } from "~/type";
import type { Route } from "./+types";

export async function loader({ request }: Route.LoaderArgs): Promise<{
  properties: Property[];
  locations: Location[];
  agents: Agent[];
}> {
  const apiUrl = import.meta.env.VITE_API_URL;

  const [propertiesRes, locationsRes, agentsRes] = await Promise.all([
    fetch(`${apiUrl}/properties`),
    fetch(`${apiUrl}/locations`),
    fetch(`${apiUrl}/agents`),
  ]);
  const [properties, locations, agents] = await Promise.all([
    propertiesRes.json(),
    locationsRes.json(),
    agentsRes.json(),
  ]);

  return { properties, locations, agents };
}

const HomePage = ({ loaderData }: Route.ComponentProps) => {
  const [listingType, setListingType] = useState("BUY");

  const { properties, locations, agents } = loaderData;
  const reducedAgents = agents.slice(0, 3);
  return (
    <>
      <HeroSection listingType={listingType} setListingType={setListingType} />
      <About />
      <Featured properties={properties} />
      <BrowseCities properties={properties} locations={locations} />
      <Trending properties={properties} />
      <Agents agents={reducedAgents} />
      <HowItWorks />
      <HomeCTA />
    </>
  );
};

export default HomePage;
