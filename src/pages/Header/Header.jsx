import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, useScroll } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { navLinks, profile } from "@/data/portfolio";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";

const linkClass = ({ isActive }) =>
  cn(
    "rounded-lg px-3 py-2 text-sm font-medium transition",
    isActive ? "bg-surface-2 text-fg" : "text-muted hover:text-fg"
  );

export default function Header() {
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();
  const { scrollYProgress } = useScroll();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        open ? "border-line bg-bg" : scrolled ? "border-line bg-bg/85 backdrop-blur-lg" : "border-transparent"
      )}
    >
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 rounded-lg">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-sm font-extrabold text-white">
            {profile.initials}
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-bold">{profile.name}</span>
            <span className="block text-xs text-muted">{profile.role}</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <NavLink key={link.path} to={link.path} end className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="icon-btn"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="icon-btn lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="container-page flex max-h-[calc(100vh-4.5rem)] flex-col gap-1 overflow-y-auto pb-5 animate-in fade-in slide-in-from-top-2 lg:hidden"
        >
          {navLinks.map((link) => (
            <NavLink key={link.path} to={link.path} end className={linkClass} onClick={() => setOpen(false)}>
              {link.label}
            </NavLink>
          ))}
        </nav>
      )}

      <motion.div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-accent-text"
        style={{ scaleX: scrollYProgress }}
      />
    </header>
  );
}
