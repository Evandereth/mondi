import { Link } from "react-router-dom";
import Wrap from "../ui/Wrap";
import CtaBand from "./CtaBand";
import { services, contactInfo } from "../../data/site";

const heading = "mb-4 font-bold uppercase tracking-wider text-white";

export default function Footer() {
  return (
    <>
      <CtaBand />
      <footer className="bg-[#0d0d0d] pb-6 pt-16 text-sm text-neutral-400">
        <Wrap>
          <div className="grid gap-10 border-b border-neutral-800 pb-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
            <div>
              <img src="/mondi-logo.svg" alt="Mondi" className="mb-4 h-14 rounded-sm bg-white px-3 py-1.5" />
              <p>Delivering excellence across Oil &amp; Gas, Construction and Procurement in Nigeria.</p>
            </div>

            <div>
              <h5 className={heading}>Company</h5>
              <ul className="space-y-2.5">
                <li><Link to="/" className="hover:text-white">Home</Link></li>
                <li><Link to="/about" className="hover:text-white">About Us</Link></li>
                <li><Link to="/services" className="hover:text-white">Services</Link></li>
                <li><Link to="/#clients" className="hover:text-white">Our Clients</Link></li>
                <li><Link to="/contact" className="hover:text-white">Contact Us</Link></li>
              </ul>
            </div>

            <div>
              <h5 className={heading}>Services</h5>
              <ul className="space-y-2.5">
                {services.map((s) => (
                  <li key={s.n}>{s.title}</li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className={heading}>Contact</h5>
              <ul className="space-y-2.5">
                {contactInfo.map((c) => (
                  <li key={c.label}>
                    <span className="mb-0.5 block text-xs font-bold uppercase tracking-wider text-neutral-500">{c.label}</span>
                    {c.href ? (
                      <a href={c.href} className="break-words transition-colors hover:text-white">{c.value}</a>
                    ) : (
                      <span>{c.value}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-2 pt-6 text-xs sm:flex-row">
            <span>© {new Date().getFullYear()} Mondi Nigeria Enterprises. All rights reserved.</span>
          </div>
        </Wrap>
      </footer>
    </>
  );
}