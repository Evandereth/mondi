import Reveal from "../ui/Reveal";
import { contactInfo } from "../../data/site";

export default function ContactInfo() {
  return (
    <div className="flex flex-col gap-5">
      {contactInfo.map((c, i) => (
        <Reveal key={c.label} v="right" delay={i * 100} className="flex items-start gap-4 bg-sand p-6">
          <div className="cut grid h-12 w-12 flex-none place-items-center bg-brand font-extrabold text-white">
            {c.icon}
          </div>
          <div className="min-w-0">
            <h4 className="mb-1 font-bold">{c.label}</h4>
            {c.href ? (
              <a
                href={c.href}
                className={`text-neutral-600 transition-colors hover:text-brand ${
                  c.href.startsWith("mailto:") ? "break-all" : ""
                }`}
              >
                {c.value}
              </a>
            ) : (
              <span className="text-neutral-600">{c.value}</span>
            )}
          </div>
        </Reveal>
      ))}
    </div>
  );
}