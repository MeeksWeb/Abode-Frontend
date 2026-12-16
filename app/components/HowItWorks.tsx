import { motion } from "motion/react";
import { FiCalendar, FiHome, FiSearch } from "react-icons/fi";

const HowItWorks = () => {
  return (
    <section className="max-w-8xl mx-auto p-8 md:p-16">
      <div>
        <div className="max-w-2xl mx-auto text-center mb-14">
          <span className="bg-neutral-100 px-4 py-2 w-fit rounded-full text-sm font-medium ">
            How it works
          </span>

          <h2 className="text-3xl md:text-5xl font-semibold text-[#171717] tracking-tight mt-4">
            Finding your next home is easier with Abode.
          </h2>

          <p className="text-gray-500 mt-4 text-base md:text-lg">
            From discovering the right property to connecting with an agent, we
            make every step simple.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {/* Step 1 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-blue-50 flex items-center justify-center">
              <FiSearch className="text-primary" size={28} />
            </div>

            <p className="text-sm font-semibold text-primary mb-3">01</p>

            <h3 className="text-xl font-semibold text-[#171717] mb-3">
              Find your property
            </h3>

            <p className="text-gray-500 leading-7 max-w-sm mx-auto">
              Explore a wide range of properties and use our search filters to
              find a home that matches your needs and budget.
            </p>
          </motion.div>

          {/* Step 2 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-center"
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-blue-50 flex items-center justify-center">
              <FiHome className="text-primary" size={28} />
            </div>

            <p className="text-sm font-semibold text-primary mb-3">02</p>

            <h3 className="text-xl font-semibold text-[#171717] mb-3">
              Explore the details
            </h3>

            <p className="text-gray-500 leading-7 max-w-sm mx-auto">
              View property photos, features, pricing and location details to
              help you make a confident decision.
            </p>
          </motion.div>

          {/* Step 3 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center"
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-blue-50 flex items-center justify-center">
              <FiCalendar className="text-primary" size={28} />
            </div>

            <p className="text-sm font-semibold text-primary mb-3">03</p>

            <h3 className="text-xl font-semibold text-[#171717] mb-3">
              Connect with an agent
            </h3>

            <p className="text-gray-500 leading-7 max-w-sm mx-auto">
              Reach out to the listing agent, ask questions and schedule a visit
              to see your preferred property.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
