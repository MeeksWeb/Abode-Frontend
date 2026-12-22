import { Form as RouterForm } from "react-router";
import SelectForm from "./SelectForm";

const Form = ({ listingType }: { listingType: string }) => {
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
          name="city"
          placeholder="Select Location"
          options={[
            { value: "Lagos", label: "Lagos" },
            { value: "Ibadan", label: "Ibadan" },
            { value: "Enugu", label: "Enugu" },
            { value: "Abeokuta", label: "Abeokuta" },
            { value: "Abuja", label: "Abuja" },
            { value: "Port Harcourt", label: "Port Harcourt" },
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
          type="submit"
          className="bg-primary text-white font-semibold h-14 px-8 rounded-xl cursor-pointer hover:bg-primary/90 transition-colors"
        >
          Search Properties
        </button>
      </RouterForm>
    </>
  );
};

export default Form;
