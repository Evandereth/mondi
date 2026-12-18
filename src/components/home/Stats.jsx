import Wrap from "../ui/Wrap";
import Reveal from "../ui/Reveal";
import { stats } from "../../data/site";

const statIcons = {
  experience: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  sectors: (
    <>
      <rect x="4" y="4" width="6" height="6" rx="1" />
      <rect x="14" y="4" width="6" height="6" rx="1" />
      <rect x="4" y="14" width="6" height="6" rx="1" />
      <rect x="14" y="14" width="6" height="6" rx="1" />
    </>
  ),
  coverage: (
    <>
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  clients: (
    <>
      <path d="M3.5 20h17M5 20V8l7-4 7 4v12M9 20v-5h6v5" />
      <path d="M8 10h.01M12 10h.01M16 10h.01" />
    </>
  ),
};

export default function Stats() {
  return (
    <section className="relative z-20 -mt-14 pb-4">
      <Wrap>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal
              as="article"
              key={stat.label}
              delay={index * 100}
              className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg md:p-6"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-orange-50 text-brand">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    {statIcons[stat.icon]}
                  </svg>
                </span>
                <span className="h-1 w-8 rounded-full bg-brand/30" aria-hidden="true" />
              </div>
              <b className="mt-6 block text-2xl font-extrabold leading-tight tracking-tight text-ink md:text-3xl">
                {stat.text ?? `${stat.n}${stat.suffix ?? ""}`}
              </b>
              <span className="mt-1.5 block text-sm font-medium text-neutral-500">
                {stat.label}
              </span>
            </Reveal>
          ))}
        </div>
      </Wrap>
    </section>
  );
}