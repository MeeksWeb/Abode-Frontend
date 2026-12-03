import { FiGrid, FiList } from "react-icons/fi";
import type { Property } from "~/type";

type SortProps = {
  postPerPage: number;
  listView: boolean;
  setListView: (listView: boolean) => void;
  properties: Property[];
};

const PropertySort = ({
  properties,
  postPerPage,
  listView,
  setListView,
}: SortProps) => {
  return (
    <section className="flex flex-wrap items-center justify-between gap-4 mb-8">
      <p className="text-neutral-500 text-sm">
        Showing
        <span className="text-gray-950 text-md font-bold ">
          {" "}
          {properties.length}
        </span>{" "}
        properties
      </p>

      {properties.length > 0 && (
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center bg-neutral-100 rounded-lg p-1">
            <button
              type="button"
              aria-label="Grid view"
              aria-pressed={!listView}
              onClick={() => setListView(false)}
              className="flex items-center justify-center size-10 rounded-md cursor-pointer aria-pressed:bg-primary aria-pressed:text-white"
            >
              <FiGrid size={20} />
            </button>
            <button
              type="button"
              aria-label="List view"
              aria-pressed={listView}
              onClick={() => setListView(true)}
              className="flex items-center justify-center size-10 rounded-md cursor-pointer aria-pressed:bg-primary aria-pressed:text-white"
            >
              <FiList size={22} />
            </button>
          </div>
          <div className="flex items-center gap-2 bg-neutral-100 rounded-lg px-4 h-12">
            <label htmlFor="sort" className="text-sm text-neutral-500">
              Sort by
            </label>
            <select
              id="sort"
              name="sort"
              className="bg-transparent text-sm font-medium cursor-pointer"
            >
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
              <option value="price-asc">Lowest price</option>
              <option value="price-desc">Highest price</option>
            </select>
          </div>
        </div>
      )}
    </section>
  );
};

export default PropertySort;
