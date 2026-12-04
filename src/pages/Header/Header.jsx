import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import { navLinks } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export default function Header() {
  const { pathname } = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => setIsMenuOpen(false), [pathname]);

  return (
    <header className="fixed left-0 top-0 z-50 w-full bg-gray-900/95 font-system backdrop-blur-md md:bg-transparent md:backdrop-blur-none">
      <div className="w-full md:fixed md:left-1/2 md:top-4 md:w-auto md:-translate-x-1/2">
        <div className="animate-gradient-x bg-gradient-to-r from-emerald-400 via-cyan-500 to-indigo-500 p-[2px] md:rounded-full">
          <nav aria-label="Main" className="bg-gray-900/90 px-4 py-2.5 backdrop-blur-md md:rounded-full md:px-6">
            <div className="flex items-center justify-between px-2 md:hidden">
              <Link to="/" className="font-bold text-white">Portfolio</Link>
              <button
                type="button"
                onClick={() => setIsMenuOpen((open) => !open)}
                className="p-2 text-white"
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? <FaTimes /> : <FaBars />}
              </button>
            </div>

            <div className={cn(isMenuOpen ? "block" : "hidden", "md:block")}>
              <div className="flex flex-col gap-2 py-4 md:flex-row md:items-center md:gap-1 md:py-0 lg:gap-2">
                {navLinks.map(({ path, label, icon: Icon }) => (
                  <NavLink
                    key={path}
                    to={path}
                    end
                    onClick={() => setIsMenuOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-all duration-300 hover:bg-white/10 md:rounded-full md:py-1.5",
                        isActive ? "bg-white/15 text-white" : "text-gray-300 hover:text-white"
                      )
                    }
                  >
                    <Icon className="text-base" aria-hidden="true" />
                    {label}
                  </NavLink>
                ))}
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
