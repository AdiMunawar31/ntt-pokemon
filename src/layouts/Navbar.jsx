import { Link, NavLink } from "react-router-dom";
import { navItems } from "../data/nav-item";

export default function Navbar() {
  return (
    <header className="glass-card flex flex-wrap justify-between items-center px-4 sm:px-6 md:px-8 py-3 sm:py-4 mx-2 sm:mx-4 mt-4 rounded-2xl">
      <Link
        to="/"
        className="text-xl sm:text-2xl font-extrabold tracking-wide text-yellow-400"
      >
        <span className="sm:hidden">NTT</span>
        <span className="hidden sm:inline">NTT Pokemon</span>
      </Link>

      <nav className="flex flex-wrap gap-4 sm:gap-6 md:gap-8 text-xs sm:text-sm uppercase tracking-wide font-semibold mt-2 sm:mt-0">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `transition ${
                isActive
                  ? "text-green-400"
                  : "text-gray-300 hover:text-green-300"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
