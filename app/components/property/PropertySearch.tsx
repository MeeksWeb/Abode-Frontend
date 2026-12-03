import { FiSearch, FiSliders } from "react-icons/fi";
FiSliders;

const PropertySearch = () => {
  return (
    <section className="flex items-center gap-4 mb-8 ">
      <form className="flex flex-1 items-center gap-3 bg-neutral-100 rounded-xl px-5 h-14">
        <FiSearch size={22} />

        <input
          type="search"
          name="search"
          placeholder="Search property type..."
          className="w-full bg-transparent outline-none text-sm"
        />
      </form>
    </section>
  );
};

export default PropertySearch;
