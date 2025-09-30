import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FiMoon, FiSun, FiSearch } from "react-icons/fi";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [dark, setDark] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [dark]);

  function onSubmit(e) {
    e.preventDefault();
    if (!query.trim()) return;
    // For now, route to Movies with query param as a placeholder global search
    navigate(`/movies?q=${encodeURIComponent(query.trim())}`);
    setIsOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur border-b border-gray-200 dark:border-gray-800">
      <div className="container-responsive flex items-center justify-between h-16 gap-4">
        <div className="flex items-center gap-3">
          <button
            className="md:hidden p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <span className="block w-5 h-0.5 bg-gray-900 dark:bg-gray-100 mb-1" />
            <span className="block w-5 h-0.5 bg-gray-900 dark:bg-gray-100 mb-1" />
            <span className="block w-5 h-0.5 bg-gray-900 dark:bg-gray-100" />
          </button>
          <NavLink to="/" className="text-xl font-semibold tracking-tight">
            HUB254
          </NavLink>
        </div>
        <form
          className="hidden md:flex items-center gap-2 flex-1 max-w-xl mx-4"
          onSubmit={onSubmit}
        >
          <div className="flex items-center gap-2 w-full bg-gray-100 dark:bg-gray-800 rounded-2xl px-3 py-2">
            <FiSearch className="text-gray-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search movies, teams, posts..."
              className="bg-transparent w-full outline-none text-sm"
            />
          </div>
        </form>
        <div className="flex items-center gap-2">
          <button
            className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800"
            onClick={() => setDark(!dark)}
            aria-label="Toggle theme"
          >
            {dark ? <FiSun /> : <FiMoon />}
          </button>
          <NavLink
            to="/auth"
            className="px-3 py-1.5 rounded-xl bg-gray-900 text-white dark:bg-white dark:text-gray-900 text-sm"
          >
            Sign In
          </NavLink>
        </div>
      </div>
      <nav
        className={`md:block ${
          isOpen ? "block" : "hidden"
        } border-t md:border-t-0 border-gray-200 dark:border-gray-800`}
      >
        <div className="container-responsive flex flex-col md:flex-row md:items-center gap-2 py-2">
          {[
            { to: "/", label: "Home" },
            { to: "/movies", label: "Movies" },
            { to: "/football", label: "Football" },
            { to: "/blog", label: "Blog" },
            { to: "/about", label: "About" },
          ].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `px-4 py-2 rounded-xl text-sm hover:bg-gray-100 dark:hover:bg-gray-800 ${
                  isActive ? "bg-gray-200 dark:bg-gray-700 font-medium" : ""
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <form className="md:hidden w-full" onSubmit={onSubmit}>
            <div className="flex items-center gap-2 w-full bg-gray-100 dark:bg-gray-800 rounded-2xl px-3 py-2">
              <FiSearch className="text-gray-500" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search..."
                className="bg-transparent w-full outline-none text-sm"
              />
            </div>
          </form>
        </div>
      </nav>
    </header>
  );
}
