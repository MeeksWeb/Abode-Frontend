import { Form as RouterForm, useNavigation } from "react-router";
import SelectForm from "./SelectForm";

const Form = ({ listingType }: { listingType: string }) => {
  const navigation = useNavigation();
  const isLoading = navigation.state !== "idle";

  return (
    <>
      <RouterForm
        method="GET"
        action="/properties"
        className="bg-white rounded-b-2xl rounded-tr-2xl p-4 grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr_auto] items-center gap-4 text-left"
      >
        {/* Listing Type */}
        <input type="hidden" name="listingType" value={listingType} />

        {/* Location */}
        <SelectForm
          label="Location"
          name="locationId"
          placeholder="Select Location"
          options={[
            { value: "1", label: "Lekki" },
            { value: "2", label: "Ikoyi" },
            { value: "3", label: "Victoria Island" },
            { value: "4", label: "Ajah" },
          ]}
        />

        {/* Property type */}
        <SelectForm
          label="Property Type"
          name="propertyType"
          placeholder="Any property"
          options={[
            { value: "Apartment", label: "Apartment" },
            { value: "Duplex", label: "Duplex" },
            { value: "Terrace", label: "Terrace" },
            { value: "Bungalow", label: "Bungalow" },
          ]}
        />

        {/* Bedrooms */}
        <SelectForm
          label="Bedrooms"
          name="bedrooms"
          placeholder="Any bedrooms"
          options={[
            { value: "1", label: "1 Bedroom" },
            { value: "2", label: "2 Bedroom" },
            { value: "3", label: "3 Bedroom" },
            { value: "4", label: "4 Bedroom" },
            { value: "5", label: "5 Bedroom" },
          ]}
        />

        {/* Search button */}
        <button
          disabled={isLoading}
          type="submit"
          className="bg-primary text-white font-semibold h-14 px-8 rounded-xl cursor-pointer hover:bg-primary/90 transition-colors"
        >
          {isLoading ? "Searching..." : "Search Properties"}
        </button>
      </RouterForm>
    </>
  );
};

export default Form;
