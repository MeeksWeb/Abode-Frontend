import { FiMapPin, FiMessageCircle } from "react-icons/fi";
import { LuBadgeCheck } from "react-icons/lu";
import { Link } from "react-router";
import type { Agent } from "~/type";

const AgentCard = ({ agent }: { agent: Agent }) => {
  return (
    <article className="group bg-neutral-50 rounded-2xl ">
      {/* Agent Image */}
      <Link
        to="/agents/1"
        className="relative block aspect-4/4.5 rounded-2xl overflow-hidden bg-neutral-100"
      >
        <img
          src={agent.image}
          alt={agent.name}
          className="size-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
        />
      </Link>

      {/* Agent Information */}
      <div className="p-3 ">
        <div className="flex items-center gap-2">
          <h3 className="text-xl font-semibold">{agent.name}</h3>

          <LuBadgeCheck className="size-5 text-primary" />
        </div>

        <p className="text-neutral-500 mt-1">Real Estate Agent</p>

        <div className="flex items-center gap-2 mt-3 text-neutral-500 text-sm">
          <FiMapPin className="size-4" />
          <span>Lagos</span>
        </div>

        <p className="text-sm text-neutral-500 leading-relaxed mt-4 line-clamp-2">
          {agent.bio}
        </p>

        {/* Contact Buttons */}
        <div className="grid grid-cols-2 gap-3 mt-5">
          <Link
            to={`/properties?agentsId=${agent.id}`}
            className="h-13 flex items-center justify-center rounded-xl bg-neutral-100 font-medium text-sm hover:bg-neutral-200 transition-colors"
          >
            View properties
          </Link>

          <a
            href="#"
            className="h-13 flex items-center justify-center gap-2 rounded-xl bg-primary text-white font-medium text-sm"
          >
            <FiMessageCircle className="size-4" />
            Contact
          </a>
        </div>
      </div>
    </article>
  );
};

export default AgentCard;
