import { Link } from "react-router";
import type { Route } from "./+types";

import { FiArrowUpRight } from "react-icons/fi";

import { useState } from "react";
import AgentCard from "~/components/AgentCard";
import AgentSearch from "~/components/AgentSearch";
import type { Agent, StrapiAgent, StrapiResponse } from "~/type";

export async function loader({ request }: Route.LoaderArgs) {
  const apiUrl = import.meta.env.VITE_API_URL;
  const imageUrl = import.meta.env.VITE_STRAPI_URL;
  const res = await fetch(`${apiUrl}/agents?populate=agentimage`);

  if (!res.ok) {
    throw new Response("failed to fetch data", {
      status: res.status,
    });
  }

  const json: StrapiResponse<StrapiAgent> = await res.json();

  const agents = json.data.map((agent) => ({
    id: agent.id,
    documentId: agent.documentId,
    name: agent.name,
    slug: agent.slug,
    email: agent.email,
    phone: agent.phone,
    agentimage: agent.agentimage?.url
      ? `${agent.agentimage?.url}`
      : "/no-image.png",
    location: agent.location,
    bio: agent.bio,
  }));

  return { agents };
}

type AgentProps = {
  loaderData: {
    agents: Agent[];
  };
};
const AgentsPage = ({ loaderData }: AgentProps) => {
  const [searchAgent, setSearchAgent] = useState("");
  const { agents } = loaderData;

  const searchResult = agents.filter((agent) => {
    const result = agent.name
      .toLowerCase()
      .includes(searchAgent.toLowerCase().trim());
    return result;
  });

  return (
    <main>
      {/* Hero Section */}
      <section className="max-w-2xl mx-auto text-center pt-4 pb-12">
        <h1 className="text-5xl md:text-6xl font-semibold">
          Meet our property experts.
        </h1>

        <p className="text-neutral-500 mt-5 text-lg leading-relaxed">
          Connect with experienced real estate professionals who understand your
          needs and help you find the right place to call home.
        </p>
      </section>

      {/* Search and Filter */}
      <section className="flex flex-col md:flex-row items-center justify-between gap-4 mt-12 mb-8">
        <div>
          <h2 className="text-2xl font-semibold">Explore agents</h2>
        </div>
        <AgentSearch
          searchAgent={searchAgent}
          searchFunction={(value: string) => setSearchAgent(value)}
        />
      </section>

      {/* Agents Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Agent Card */}
        {searchResult.map((agent) => (
          <AgentCard agent={agent} key={agent.id} />
        ))}
      </section>

      {/* Empty State Fallback */}
      {searchResult.length === 0 && (
        <div className="rounded-2xl border border-charcoal-800 bg-charcoal-900/30 py-16 text-center">
          <p className="text-charcoal-400">
            {`No name found matching "${searchAgent}"`}
          </p>
        </div>
      )}

      {/* Call to Action */}
      <section className="mt-24 rounded-3xl bg-[#E8F6FE] px-6 py-16 text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold">
            Your next home starts with a conversation.
          </h2>

          <p className="text-neutral-600 mt-4 leading-relaxed">
            Explore exceptional properties and connect with professionals who
            make finding your next home a seamless experience.
          </p>

          <Link
            to="/properties"
            className="inline-flex items-center justify-center gap-3 bg-primary text-white rounded-xl h-13 px-6 mt-7 font-medium"
          >
            Explore properties
            <FiArrowUpRight className="size-5" />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default AgentsPage;
