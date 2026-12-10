import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { NavLink } from "react-router";
import { useFavorite } from "~/context/FavoriteContext";

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const base = "transition text-black hover:text-primary relative ";
  const active = "text-primary font-semibold relative ";
  const { favorites } = useFavorite();

  return (
    <nav className="sticky top-0 z-100 w-full border-b border-gray-200 bg-white backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-12">
        <NavLink to="/" className="font-display text-primary font-bold text-lg">
          <h1 className="text-2xl">Abode</h1>
        </NavLink>

        {/* DESKTOP VIEW */}
        <div className="space-x-6 hidden md:flex items-center  ">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? active : base)}
          >
            Home
          </NavLink>
          <NavLink
            to="/properties"
            className={({ isActive }) => (isActive ? active : base)}
          >
            Properties
          </NavLink>
          <NavLink
            to="/agents"
            className={({ isActive }) => (isActive ? active : base)}
          >
            Agents
          </NavLink>
          <NavLink
            to="/favorites"
            className={({ isActive }) => (isActive ? active : base)}
          >
            Favorites
            {favorites.length >= 1 && (
              <span className="absolute -top-2 -right-1 size-4 rounded-full bg-primary text-white text-[9px] font-semibold flex items-center justify-center">
                {favorites.length}
              </span>
            )}
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? active : base)}
          >
            About
          </NavLink>
        </div>

        <div className="flex md:hidden items-center ">
          <button
            className="text-primary font-bold text-xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* MOBILE VIEW */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white backdrop-blur-md px-6 py-4 space-x-4 text-center ">
          <NavLink
            to="/"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) => (isActive ? active : base)}
          >
            Home
          </NavLink>
          <NavLink
            to="/properties"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) => (isActive ? active : base)}
          >
            Properties
          </NavLink>
          <NavLink
            to="/agents"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) => (isActive ? active : base)}
          >
            Agents
          </NavLink>
          <NavLink
            to="/favorites"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) => (isActive ? active : base)}
          >
            Favorites
            {favorites.length >= 1 && (
              <span className="absolute -top-2 -right-1 size-4 rounded-full bg-primary text-white text-[9px] font-semibold flex items-center justify-center">
                {favorites.length}
              </span>
            )}
          </NavLink>
          <NavLink
            to="/about"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) => (isActive ? active : base)}
          >
            About
          </NavLink>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
