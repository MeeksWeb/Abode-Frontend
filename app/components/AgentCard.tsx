import { FiMapPin, FiMessageCircle } from "react-icons/fi";
import { LuBadgeCheck } from "react-icons/lu";
import type { Agent } from "~/type";

const AgentCard = ({ agent }: { agent: Agent }) => {
  return (
    <article className="group bg-neutral-50 rounded-2xl ">
      {/* Agent Image */}
      <div className="relative aspect-4/4.5 rounded-2xl overflow-hidden bg-neutral-100">
        <img
          src={agent.agentimage}
          alt={agent.name}
          className="size-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Agent Information */}
      <div className="p-3">
        <div className="flex items-center gap-2">
          <h3 className="text-xl font-semibold">{agent.name}</h3>

          <LuBadgeCheck className="size-5 text-primary" />
        </div>

        <div className="flex items-center gap-2 mt-2 text-neutral-500 text-sm">
          <FiMapPin className="size-4" />
          <span>{agent.location}</span>
        </div>

        <p className="text-sm text-neutral-500 leading-relaxed mt-2 line-clamp-2">
          {agent.bio}
        </p>

        {/* Contact Buttons */}

        <a
          href={`mailto:${agent.email}`}
          className="h-13 flex items-center mt-5 w-full justify-center gap-2 rounded-xl bg-neutral-200 text-black font-medium text-sm hover:bg-neutral-300/70 transition-all "
        >
          <FiMessageCircle className="size-4" />
          Contact
        </a>
      </div>
    </article>
  );
};

export default AgentCard;
