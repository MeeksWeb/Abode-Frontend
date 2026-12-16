import { FiArrowRight } from "react-icons/fi";
import { Link } from "react-router";
import type { Agent } from "~/type";
import AgentCard from "./AgentCard";

const Agents = ({ agents }: { agents: Agent[] }) => {
  return (
    <section className="max-w-8xl mx-auto p-8 md:p-16">
      <div>
        {/* Section heading */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10">
          <div>
            <span className="bg-neutral-100 px-4 py-2 w-fit rounded-full text-sm font-medium">
              Our Professionals
            </span>

            <h2 className="text-3xl lg:text-4xl font-semibold text-[#171717] mt-3">
              Meet the people behind your next move.
            </h2>

            <p className="text-gray-500 mt-3 max-w-lg">
              Connect with experienced property agents who make finding your
              next home easier.
            </p>
          </div>

          <Link
            to="/agents"
            className="hidden sm:flex items-center gap-3 bg-primary text-white rounded-full px-5 py-3 text-sm font-medium hover:bg-primary/90 transition-all"
          >
            Explore All Agents
            <FiArrowRight size={20} />
          </Link>
        </div>

        {/* Agent cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Agent card */}
          {agents.map((agent) => (
            <AgentCard agent={agent} />
          ))}
        </div>
      </div>
      
      {/* Mobile explore button */}
      <Link
        to="/agents"
        className="sm:hidden flex items-center justify-center gap-3 bg-primary hover:bg-primary/90 transition-all text-white rounded-full px-6 py-4 mt-6 text-sm font-medium"
      >
        Explore All Agents
        <FiArrowRight size={20} />
      </Link>
    </section>
  );
};

export default Agents;
