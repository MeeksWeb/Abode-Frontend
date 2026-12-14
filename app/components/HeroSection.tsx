import { motion } from "motion/react";
import Form from "./Form";

type listingProps = {
  listingType: string;
  setListingType: (listingType: string) => void;
};

const HeroSection = ({ listingType, setListingType }: listingProps) => {
  return (
    <section className="relative overflow-hidden">
      {/* Background image */}
      <img
        src="/house/House9.jpg"
        alt="Modern luxury home"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Hero content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 flex flex-col items-center justify-center min-h-162.5 px-6 py-20 text-center"
      >
        <h1 className="text-white text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.1] max-w-3xl">
          FIND A PLACE TO CALL HOME
        </h1>

        <p className="text-white/90 text-base md:text-lg max-w-xl mt-6">
          Discover exceptional properties to buy or rent in locations that match
          your lifestyle and budget.
        </p>

        {/* Search container */}
        <div className="w-full max-w-5xl mt-12">
          {/* Buy and Rent tabs */}
          <div className="flex w-fit bg-white rounded-t-2xl p-2 gap-2">
            <button
              type="button"
              onClick={() => setListingType("BUY")}
              aria-pressed={listingType === "BUY"}
              className={`rounded-lg px-8 py-3 font-medium cursor-pointer transition-all ${listingType === "BUY" ? "bg-primary text-white " : "hover:bg-gray-100"} `}
            >
              Buy
            </button>

            <button
              type="button"
              onClick={() => setListingType("RENT")}
              aria-pressed={listingType === "RENT"}
              className={`rounded-lg px-8 py-3 font-medium cursor-pointer transition-all ${listingType === "RENT" ? "bg-primary text-white " : "hover:bg-gray-100"} `}
            >
              Rent
            </button>
          </div>

          {/* Search form */}
          <Form listingType={listingType} />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
