import Wrap from "../ui/Wrap";
import Eyebrow from "../ui/Eyebrow";
import Reveal from "../ui/Reveal";
import { clients } from "../../data/site";

function ClientGroup({ duplicate = false }) {
  return (
    <ul className="client-marquee__group" aria-hidden={duplicate || undefined}>
      {clients.map((client) => (
        <li key={client.name} className="flex shrink-0 items-center gap-4 whitespace-nowrap">
          <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
          {client.logo ? (
            <img
              src={client.logo}
              alt={client.name}
              className="h-10 max-w-40 object-contain"
            />
          ) : (
            <span className="text-2xl font-bold tracking-tight text-neutral-700 md:text-3xl">
              {client.name}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function Clients() {
  return (
    <section id="clients" className="overflow-hidden py-16 text-center md:py-20">
      <Wrap>
        <Reveal>
          <Eyebrow>Our Clients</Eyebrow>
          <h2 id="clients-heading" className="text-3xl font-extrabold tracking-tight md:text-4xl">
            Trusted by leading institutions
          </h2>
        </Reveal>
      </Wrap>

      <div
        className="client-marquee mt-9 border-y border-neutral-200 bg-sand/60 py-7 md:py-8"
        role="region"
        aria-label="Selected Mondi clients"
        aria-labelledby="clients-heading"
      >
        <div className="client-marquee__track">
          <ClientGroup />
          <ClientGroup duplicate />
        </div>
      </div>

      <Wrap>
        <p className="mt-6 text-sm font-medium text-neutral-500">
          Alongside many other reputable companies across Nigeria.
        </p>
      </Wrap>
    </section>
  );
}