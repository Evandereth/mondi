import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { navLinks } from "../../data/site";
import Wrap from "../ui/Wrap";

export default function Navbar() {
  const navRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const closeOnOutsideClick = (event) => {
      if (!navRef.current?.contains(event.target)) setOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  const isActive = (to) => {
    const [p, h] = to.split("#");
    const path = p || "/";
    return h ? pathname === path && hash === `#${h}` : pathname === path && !hash;
  };

  return (
    <nav
      ref={navRef}
      className={`sticky top-0 z-50 border-b border-neutral-200 bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-md" : ""
      }`}
    >
      <Wrap className="flex h-20 items-center justify-between md:h-23">
        <Link to="/" onClick={() => setOpen(false)} aria-label="Mondi Nigeria Enterprises home" className="block shrink-0">
  <img
    src="/mondi-logo.svg"
    alt="Mondi Nigeria Enterprises"
    width="251"
    height="89"
    className="h-12 w-auto max-w-none shrink-0 object-contain md:h-16"
  />
</Link>

        <ul className="hidden gap-10 text-lg font-semibold md:flex">
          {navLinks.map((l) => (
            <li key={l.label}>
              <Link
                to={l.to}
                onClick={() => setOpen(false)}
                className={`transition-colors hover:text-brand ${isActive(l.to) ? "text-brand" : ""}`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          to="/contact"
          onClick={() => setOpen(false)}
          className="hidden rounded bg-brand px-6 py-3 text-[15px] font-bold text-white transition-colors hover:bg-brand-dark md:inline-block"
        >
          Contact Us
        </Link>

        <button
          className="grid h-10 w-10 cursor-pointer place-items-center md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? (
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </Wrap>

      {open && (
        <ul className="space-y-1 border-t bg-white px-5 py-4 md:hidden">
          {navLinks.map((l) => (
            <li key={l.label}>
              <Link
                to={l.to}
                onClick={() => setOpen(false)}
                className={`block py-2 font-semibold ${isActive(l.to) ? "text-brand" : ""}`}
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-5 block rounded bg-brand py-3 text-center font-bold text-white"
            >
              Contact Us
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
}