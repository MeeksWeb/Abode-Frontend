import { useState } from "react";
import About from "~/components/About";
import Agents from "~/components/Agents";
import BrowseCities from "~/components/BrowseCities";
import Featured from "~/components/Featured";
import HeroSection from "~/components/HeroSection";
import HomeCTA from "~/components/HomeCTA";
import HowItWorks from "~/components/HowItWorks";
import Trending from "~/components/Trending";
import type {
  Property,
  StrapiAgent,
  StrapiLocation,
  StrapiProperty,
  StrapiResponse,
} from "~/type";
import type { Route } from "./+types";

export async function loader({ request }: Route.LoaderArgs) {
  const apiUrl = import.meta.env.VITE_API_URL;
  const imageUrl = import.meta.env.VITE_STRAPI_URL;

  const [propertiesRes, agentsRes, locationsRes] = await Promise.all([
    fetch(`${apiUrl}/properties?populate=*`),
    fetch(`${apiUrl}/agents?populate=*`),
    fetch(`${apiUrl}/locations?populate=*`),
  ]);

  if (!propertiesRes.ok || !agentsRes || !locationsRes) {
    throw new Response("failed to fetch data", {
      status: !propertiesRes.ok
        ? propertiesRes.status
        : !agentsRes.ok
          ? agentsRes.status
          : locationsRes.status,
    });
  }

  const propertyJson: StrapiResponse<StrapiProperty> =
    await propertiesRes.json();
  const agentJson: StrapiResponse<StrapiAgent> = await agentsRes.json();
  const locationJson: StrapiResponse<StrapiLocation> =
    await locationsRes.json();

  const properties: Property[] = propertyJson.data.map((property) => ({
    id: property.id,
    documentId: property.documentId,
    title: property.title,
    slug: property.slug,
    description: property.description,
    price: property.price,
    currency: property.currency,
    pricePeriod: property.pricePeriod,
    locationName: property.locationName,
    location: property.locationName,
    locationDetails: property.location
      ? {
          ...property.location,
          cityimage: property.location.cityimage?.url ?? "/no-image.png",
        }
      : null,
    locationId: property.locationId,
    city: property.city,
    bedrooms: property.bedrooms,
    bathrooms: property.bathrooms,
    area: property.area,
    areaUnit: property.areaUnit,
    propertyType: property.propertyType,
    listingType: property.listingType,
    featured: property.featured,
    trending: property.trending,
    houseimage: property.houseimage?.url
      ? `${property.houseimage.url}`
      : "/no-image.png",
    images: property.images,
    amenities: property.amenities,
    propertyStatus: property.propertyStatus,
    date: property.date,
    yearBuilt: property.yearBuilt,
    condition: property.condition,
    parkingSpaces: property.parkingSpaces,
    agent: property.agent
      ? {
          ...property.agent,
          location: property.agent.location ?? "",
          image: property.agent.image?.url
            ? `${imageUrl}${property.agent.image?.url}`
            : "",
          agentimage: property.agent.agentimage?.url ?? "/no-image.png",
        }
      : null,
    agentId: property.agent?.id ?? 0,
  }));

  const agents = agentJson.data.map((agent) => ({
    ...agent,
    location: agent.location ?? "",
    image: agent.image?.url ?? "/no-image.png",
    agentimage: agent.agentimage?.url ?? "/no-image.png",
  }));
  const locations = locationJson.data.map((location) => ({
    ...location,
    cityimage: location.cityimage?.url ?? "/no-image.png",
  }));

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
