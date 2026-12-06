import { FiSearch } from "react-icons/fi";

type searchProps = {
  searchAgent: string;
  searchFunction: (value: string) => void;
};

const AgentSearch = ({ searchAgent, searchFunction }: searchProps) => {
  return (
    <div className="flex items-center gap-3 w-full md:w-auto bg-neutral-100 rounded-xl px-4 py-3 ">
      <FiSearch className="size-5 text-neutral-500" />

      <input
        value={searchAgent}
        type="search"
        onChange={(e) => searchFunction(e.target.value)}
        placeholder="Search agents by name"
        className="outline-none bg-transparent w-full md:w-56"
      />
    </div>
  );
};

export default AgentSearch;
