import { motion } from "motion/react";
import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router";

const About = () => {
  return (
    <section className="max-w-8xl mx-auto p-8 md:p-16">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-10 lg:gap-20">
        {/* Left section */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-start gap-8"
        >
          <span className="bg-neutral-100 px-4 py-2 rounded-full text-sm font-medium">
            Who we are
          </span>

          <img
            src="/home.png"
            alt="Modern residential property"
            className="w-full max-w-[320px] aspect-square object-cover rounded-2xl"
            loading="lazy"
          />
        </motion.div>

        {/* Right section */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="flex flex-col items-start justify-center"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium leading-[1.3]">
            Finding the right home should be simple. At Abode, we connect you
            with exceptional properties to buy or rent.{" "}
            <span className="text-neutral-400">
              Helping you discover spaces that match your lifestyle, your needs
              and your budget.
            </span>
          </h2>

          <Link
            to="/about"
            className="inline-flex items-center justify-center gap-3 bg-primary text-white h-13 px-6 rounded-2xl font-medium mt-8 hover:bg-primary/90 transition-colors"
          >
            More about us
            <FiArrowUpRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
