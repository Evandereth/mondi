import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { navLinks } from "../../data/site";
import Wrap from "../ui/Wrap";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => setOpen(false), [pathname, hash]);

  const isActive = (to) => {
    const [p, h] = to.split("#");
    const path = p || "/";
    return h ? pathname === path && hash === `#${h}` : pathname === path && !hash;
  };

  return (
    <nav
      className={`sticky top-0 z-50 border-b border-neutral-200 bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-md" : ""
      }`}
    >
      <Wrap className="flex h-[72px] items-center justify-between md:h-[84px]">
        <Link to="/" aria-label="Mondi Nigeria Enterprises home">
          <img src="/mondi-logo.svg" alt="Mondi Nigeria Enterprises" className="h-11 w-auto md:h-14" />
        </Link>

        <ul className="hidden gap-8 text-[15px] font-semibold md:flex">
          {navLinks.map((l) => (
            <li key={l.label}>
              <Link
                to={l.to}
                className={`transition-colors hover:text-brand ${isActive(l.to) ? "text-brand" : ""}`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          to="/contact"
          className="hidden rounded bg-brand px-6 py-3 text-[15px] font-bold text-white transition-colors hover:bg-brand-dark md:inline-block"
        >
          Request a Quote
        </Link>

        <button
          className="text-2xl md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? "✕" : "☰"}
        </button>
      </Wrap>

      {open && (
        <ul className="space-y-1 border-t bg-white px-5 py-4 md:hidden">
          {navLinks.map((l) => (
            <li key={l.label}>
              <Link
                to={l.to}
                className={`block py-2 font-semibold ${isActive(l.to) ? "text-brand" : ""}`}
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/contact" className="mt-2 block rounded bg-brand py-3 text-center font-bold text-white">
              Request a Quote
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
}