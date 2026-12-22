import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router";

type CityProps = {
  cityImage: (value: string) => string;
  cityCount: number;
  cityName: string;
  className?: string;
};
const CityCard = ({
  cityImage,
  cityCount,
  cityName,
  className = "h-105 md:h-150 lg:h-full",
}: CityProps) => {
  return (
    <Link
      to={`/properties?city=${cityName}`}
      className={`relative ${className} rounded-2xl overflow-hidden group`}
    >
      <img
        src={cityImage(cityName)}
        alt={cityName}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-linear-to-t from-black/75 via-transparent to-transparent" />

      <div className="absolute bottom-0 left-0 p-6 text-white">
        <h3 className="text-xl font-medium">{cityName}</h3>
        <p className="text-white/80 mt-2 text-sm">
          {cityCount} {cityCount > 1 ? "properties" : "property"}{" "}
        </p>
      </div>
      <div className="absolute bottom-8 right-5 size-10 rounded-full bg-white flex items-center justify-center text-neutral-900 group-hover:bg-primary group-hover:text-white transition-colors">
        <FiArrowUpRight size={20} />
      </div>
    </Link>
  );
};

export default CityCard;
