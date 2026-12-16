import { motion } from "motion/react";
import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router";

const HomeCTA = () => {
  return (
    <section className="px-8 md:px-16 py-12 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="max-w-8xl mx-auto bg-primary rounded-3xl px-6 py-16 md:px-16 md:py-20 text-center"
      >
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-semibold text-white tracking-tight leading-tight">
            Your next home could be just a click away.
          </h2>

          <p className="text-white/85 text-base md:text-lg mt-5 leading-7 max-w-xl mx-auto">
            Explore carefully selected properties, discover places you'll love,
            and take the first step towards finding your next home.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-9">
            <Link
              to="/properties"
              className="inline-flex items-center justify-center gap-2 bg-white text-[#171717] px-7 py-4 rounded-full font-semibold hover:bg-neutral-100 transition-colors w-full sm:w-auto"
            >
              Explore properties
              <FiArrowUpRight size={19} />
            </Link>

            <Link
              to="/agents"
              className="inline-flex items-center justify-center px-7 py-4 rounded-full border border-white/40 text-white font-semibold hover:bg-white/10 transition-colors w-full sm:w-auto"
            >
              Meet our agents
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default HomeCTA;
