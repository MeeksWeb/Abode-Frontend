import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import PropertyCard from "~/components/property/PropertyCard";
import PropertySearch from "~/components/property/PropertySearch";
import PropertySort from "~/components/property/PropertySort";
import type { Property, StrapiProperty, StrapiResponse } from "~/type";
import type { Route } from "./+types";

export async function loader({ request }: Route.LoaderArgs) {
  // Logic for search
  const newUrl = new URL(request.url);

  //These gets the brower URL value using the key added to the get()...in form, its the name
  const listingType = newUrl.searchParams.get("listingType");
  const locationId = newUrl.searchParams.get("locationId");
  const propertyType = newUrl.searchParams.get("propertyType");
  const bedrooms = newUrl.searchParams.get("bedrooms");

  const sort = newUrl.searchParams.get("sort"); //sort, isnt part of the home search
  const agentId = newUrl.searchParams.get("agentId");
  const city = newUrl.searchParams.get("city");

  const params = new URLSearchParams(); //copy the existing URL

  // helps to avoid error incase a user clicks only the buy or sell and not fill the other input fields before submitting....it skips the empty fields
  if (listingType) {
    // params.set("listingType", listingType); JSON format
    params.set("filters[listingType][$eq]", listingType); //Strapi format
  }

  if (locationId) {
    // params.set("locationId", locationId);
    params.set("filters[locationId][$eq]", locationId);
  }

  if (propertyType) {
    // params.set("propertyType", propertyType);
    params.set("filters[propertyType][$eq]", propertyType);
  }

  if (bedrooms) {
    // params.set("bedrooms", bedrooms);
    params.set("filters[bedrooms][$eq]", bedrooms);
  }

  if (sort) {
    params.set("sort", sort); //_sort for json and sort for strapi
  }

  if (city) {
    params.set("filters[city][$eq]", city);
  }

  const apiUrl = import.meta.env.VITE_API_URL;
  const imageUrl = import.meta.env.VITE_IMAGE_URL;
  const res = await fetch(
    `${apiUrl}/properties?${params.toString()}&populate=*`,
  );

  if (!res.ok) {
    throw new Response("failed to fetch data", {
      status: res.status,
    });
  }

  const json: StrapiResponse<StrapiProperty> = await res.json();
  const properties: Property[] = json.data.map((item) => ({
    id: item.id,
    documentId: item.documentId,
    title: item.title,
    slug: item.slug,
    description: item.description,
    price: item.price,
    currency: item.currency,
    pricePeriod: item.pricePeriod,
    location: item.locationName,
    locationId: item.locationId,
    city: item.city,
    bedrooms: item.bedrooms,
    bathrooms: item.bathrooms,
    area: item.area,
    areaUnit: item.areaUnit,
    propertyType: item.propertyType,
    listingType: item.listingType,
    featured: item.featured,
    trending: item.trending,
    houseimage: item.houseimage?.url
      ? `${item.houseimage.url}`
      : "/no-image.png",
    images: item.images,
    amenities: item.amenities,
    propertyStatus: item.propertyStatus,
    date: item.date,
    yearBuilt: item.yearBuilt,
    condition: item.condition,
    parkingSpaces: item.parkingSpaces,
    agent: item.agent
      ? {
          ...item.agent,
          location: item.agent.location ?? "",
          image: item.agent.image?.url
            ? `${imageUrl}${item.agent.image?.url}`
            : "/no-image.png",
          agentimage: item.agent.agentimage?.url ?? "/no-image.png",
        }
      : null,
    agentId: item.agent?.id ?? 0,
    locationDetails: item.location
      ? {
          ...item.location,
          cityimage: item.location.cityimage?.url ?? "/no-image.png",
        }
      : null,
  }));

  return { properties };
}

const PropertyPage = ({ loaderData }: Route.ComponentProps) => {
  const { properties } = loaderData;
  const [listView, setListView] = useState(false);
  const [propertySearch, setPropertySearch] = useState("");
  const [searchParams] = useSearchParams();

  //Property Search Logic
  const searchResult = properties.filter((property) => {
    const result =
      property.title
        .toLowerCase()
        .includes(propertySearch.toLowerCase().trim()) ||
      property.location
        ?.toLowerCase()
        .includes(propertySearch.toLowerCase().trim());
    return result;
  });

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);

  // This resets pagination to the first page when the user searches or sorts.
  useEffect(() => {
    setCurrentPage(1);
  }, [searchParams]);

  const postPerPage = 6;
  const totalPages = Math.ceil(searchResult.length / postPerPage);
  const indexOfLastPost = currentPage * postPerPage;
  const indexOfFirstPost = indexOfLastPost - postPerPage;
  const currentPost = searchResult.slice(indexOfFirstPost, indexOfLastPost);

  const renderPagination = () => (
    <section className="flex items-center justify-center gap-2 mt-12">
      {Array.from({ length: totalPages }, (_, idx) => (
        <button
          key={idx + 1}
          className={`size-11 rounded-lg font-medium cursor-pointer transition-all ${currentPage === idx + 1 ? "bg-primary text-white" : "hover:bg-neutral-100"}`}
          onClick={() => setCurrentPage(idx + 1)}
        >
          {idx + 1}
        </button>
      ))}
    </section>
  );

  return (
    <main>
      {/* Hero section */}
      <section className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 mb-12">
        <div>
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-4">
            Explore Properties
          </p>

          <h1 className="text-5xl lg:text-7xl font-semibold leading-[1.1]">
            Find your next <br /> home
          </h1>

          <p className="text-neutral-500 text-lg mt-5">
            Discover exceptional properties to buy or rent across Lagos.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl">
          <img
            src="/home.png"
            alt="Modern residential property"
            className="w-full h-72 object-cover"
          />
        </div>
      </section>

      {/* Search and filter section */}
      <PropertySearch
        propertySearch={propertySearch}
        onPropertySearch={(value: string) => {
          setPropertySearch(value);
          setCurrentPage(1);
        }}
      />

      {/* Sorting & View */}
      <PropertySort
        properties={properties}
        currentPost={currentPost}
        postPerPage={postPerPage}
        listView={listView}
        setListView={setListView}
      />

      {/* Properties grid */}
      {currentPost.length === 0 && (
        <div className="col-span-full text-center py-20">
          <h2 className="text-2xl font-semibold">No properties found</h2>

          <p className="text-neutral-500 mt-2">
            Try adjusting your search criteria.
          </p>

          <Link
            to="/properties"
            className="inline-block bg-primary text-white px-6 py-3 rounded-lg mt-6"
          >
            <button onClick={() => setPropertySearch("")}>
              View all properties
            </button>
          </Link>
        </div>
      )}
      <section
        className={
          listView
            ? "grid gap-6"
            : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        }
      >
        {/* Property card */}
        {currentPost.map((property, index) => (
          <motion.div
            initial={{ opacity: 0, y: 25, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.6,
              ease: "easeOut",
              delay: index * 0.12,
            }}
          >
            <PropertyCard
              property={property}
              listView={listView}
              key={property.id}
            />
          </motion.div>
        ))}
      </section>
      {/* 
      {properties.length < 6 && (
        <Link
          to="/properties"
          className=" flex mt-12 mx-auto justify-center w-50 gap-3 bg-primary text-white rounded-xl px-5 py-3 text-sm font-medium hover:bg-primary/90 transition-all"
        >
          All Properties
        </Link>
      )} */}

      {/* Pagination */}
      {totalPages > 1 && renderPagination()}
    </main>
  );
};

export default PropertyPage;
