import { motion } from "motion/react";
import { FiArrowRight } from "react-icons/fi";
import { Link } from "react-router";
import type { Property } from "~/type";
import FeaturedCard from "./FeaturedCard";


const Featured = ({ properties }: { properties: Property[] }) => {
  const featured = properties
    .filter((property) => property.featured === true)
    .slice(0, 3);
  return (
    <section className="max-w-8xl mx-auto p-8 md:p-16">
      {/* Section heading */}
      <div className="flex items-end justify-between gap-4 mb-8">
        <div className="flex flex-col gap-5">
          <span className="bg-neutral-100 px-4 py-2 w-fit rounded-full text-sm font-medium">
            Featured Properties
          </span>

          <h2 className="text-3xl md:text-4xl font-semibold ">
            Handpicked for you
          </h2>
        </div>

        <Link
          to="/properties"
          className="hidden sm:flex items-center gap-3 bg-primary text-white rounded-full px-5 py-3 text-sm font-medium hover:bg-primary/90 transition-all"
        >
          View All Properties
          <FiArrowRight size={18} />
        </Link>
      </div>

      {/* Property grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {featured.map((feature, index) => (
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
            <FeaturedCard key={feature.id} feature={feature} />
          </motion.div>
        ))}
      </div>
      <Link
        to="/properties"
        className="sm:hidden flex items-center justify-center gap-3 bg-primary hover:bg-primary/90 transition-all text-white rounded-full px-6 py-4 mt-6 text-sm font-medium"
      >
        Explore All Properties
        <FiArrowRight size={20} />
      </Link>
    </section>
  );
};

export default Featured;
