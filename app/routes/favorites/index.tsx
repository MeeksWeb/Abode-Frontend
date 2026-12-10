import { useState } from "react";
import { FiHeart } from "react-icons/fi";
import { Link } from "react-router";
import FeaturedCard from "~/components/FeaturedCard";
import { useFavorite } from "~/context/FavoriteContext";

const FavoritePage = () => {
  const { favorites } = useFavorite();
  const [currentPage, setCurrentPage] = useState(1);

  const postPerPage = 6;
  const totalPages = Math.ceil(favorites.length / postPerPage);
  const indexOfLastPost = currentPage * postPerPage;
  const indexOfFirstPost = indexOfLastPost - postPerPage;
  const currentPost = favorites.slice(indexOfFirstPost, indexOfLastPost);

  const renderPagination = () => (
    <section className="flex items-center justify-center gap-2 mt-12">
      {Array.from({ length: totalPages }, (_, idx) => (
        <button
          key={idx + 1}
          className={`size-11 rounded-lg font-medium cursor-pointer transition-all ${currentPage === idx + 1 ? "bg-primary text-white" : "hover:bg-neutral-100"}`}
          onClick={() => setCurrentPage(idx + 1)}
        >
          {idx + 1}
        </button>
      ))}
    </section>
  );

  return (
    <main>
      <section className="mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-semibold">
              Your saved properties.
            </h1>
            <p className="text-neutral-500 mt-3 text-lg">
              Keep track of the homes and spaces you love.
            </p>
          </div>
          <p className="text-neutral-500">
            {favorites.length} saved{" "}
            {favorites.length === 1 ? "property" : "properties"}
          </p>
        </div>
      </section>

      {favorites.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentPost.map((property) => (
            <FeaturedCard key={property.id} feature={property} />
          ))}
        </div>
      ) : (
        <section className="py-24 text-center">
          <div className="size-20 bg-neutral-100 rounded-full flex items-center justify-center mx-auto">
            <FiHeart className="size-9 text-neutral-400" />
          </div>
          <h2 className="text-2xl font-semibold mt-6">
            No saved properties yet
          </h2>
          <p className="text-neutral-500 mt-3 max-w-md mx-auto">
            When you find a property you love, save it here to easily find it
            again.
          </p>
          <Link
            to="/properties"
            className="inline-flex items-center justify-center h-13 px-6 rounded-xl bg-primary text-white font-medium mt-7"
          >
            Explore properties
          </Link>
        </section>
      )}

      {totalPages > 1 && renderPagination()}
    </main>
  );
};

export default FavoritePage;
