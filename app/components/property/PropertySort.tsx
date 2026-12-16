import { FiGrid, FiList } from "react-icons/fi";
import { useSearchParams } from "react-router";
import type { Property } from "~/type";

type SortProps = {
  postPerPage: number;
  listView: boolean;
  setListView: (listView: boolean) => void;
  properties: Property[];
  currentPost: Property[];
};

const PropertySort = ({
  properties,
  postPerPage,
  listView,
  setListView,
  currentPost,
}: SortProps) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const sortingFunction = (value: string) => {
    const params = new URLSearchParams(searchParams); //helps to copy existing url, incase you are searched for apartment...
    params.set("sort", value); //adds your sorting to the url using key:value pairs
    setSearchParams(params);
  };

  return (
    <section className="flex flex-wrap items-center justify-between gap-4 mb-8">
      <p className="text-neutral-500 text-sm">
        Showing
        <span className="text-gray-950 text-md font-bold ">
          {" "}
          {currentPost.length}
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
              value={searchParams.get("sort") || "price"}
              onChange={(e) => sortingFunction(e.target.value)}
              className="bg-transparent text-sm font-medium cursor-pointer"
            >
              //JSON
              {/* <option value="-date">Newest</option>
              <option value="date">Oldest</option>
              <option value="price">Lowest price</option>
              <option value="-price">Highest price</option> */}
              //STRAPI
              <option value="date:desc">Newest</option>
              <option value="date:asc">Oldest</option>
              <option value="price:asc">Lowest price</option>
              <option value="price:desc">Highest price</option>
            </select>
          </div>
        </div>
      )}
    </section>
  );
};

export default PropertySort;
