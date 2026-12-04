import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import { navLinks, profile, socials } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface/60">
      <div className="container-page py-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-xs">
            <p className="text-lg font-bold">{profile.name}</p>
            <p className="mt-2 text-sm text-muted">
              {profile.role} building secure, scalable web applications with Laravel.
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path} onClick={() => window.scrollTo({ top: 0 })} className="text-sm text-muted hover:text-fg">
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex gap-2">
            {socials.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label={label}>
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div className="mt-10 flex items-center justify-between gap-4 border-t border-line pt-6">
          <p className="text-sm text-muted">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="icon-btn shrink-0" aria-label="Back to top">
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
