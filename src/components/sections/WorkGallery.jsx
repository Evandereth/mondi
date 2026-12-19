import { Link } from "react-router-dom";
import Wrap from "../ui/Wrap";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { workGallery } from "../../data/site";

export default function WorkGallery({ featuredOnly = false }) {
  const images = featuredOnly
    ? workGallery.filter((item) => item.featured)
    : workGallery;

  return (
    <section
      id={featuredOnly ? undefined : "work-gallery"}
      className={`${featuredOnly ? "bg-white" : "bg-sand"} py-20 md:py-24`}
    >
      <Wrap>
        <SectionHeading
          eyebrow={featuredOnly ? "Inside the Work" : "Our Work in Pictures"}
          title={featuredOnly ? "A closer look of the site during work." : "From site activity to finished surfaces."}
          aside={
            featuredOnly
              ? "A few glimpses of the equipment, materials and infrastructure behind the work."
              : "Explore a broader look across construction, materials handling and the industries we serve."
          }
        />
        <div
          className={
            featuredOnly
              ? "grid gap-4 md:grid-cols-3 md:grid-rows-2"
              : "grid gap-5 sm:grid-cols-2 md:grid-cols-3"
          }
        >
          {images.map((item, index) => (
            <Reveal
              as="figure"
              key={item.image}
              delay={(index % 3) * 100}
              className={`group relative overflow-hidden rounded-xl bg-ink shadow-sm ${
                featuredOnly
                  ? index === 0
                    ? "aspect-[4/3] md:col-span-2 md:row-span-2 md:aspect-auto md:min-h-[440px]"
                    : "aspect-[4/3] md:aspect-auto md:min-h-[212px]"
                  : "aspect-[4/3]"
              }`}
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" aria-hidden="true" />
              <figcaption className="absolute bottom-0 left-0 right-0 p-5 text-white md:p-6">
                <span className="mb-2 block text-xs font-extrabold uppercase tracking-[0.16em] text-brand">
                  {item.category}
                </span>
                <span className="text-xl font-extrabold">{item.caption}</span>
              </figcaption>
            </Reveal>
          ))}
        </div>
        {featuredOnly && (
          <div className="mt-8 text-center">
            <Link
              to="/services#work-gallery"
              className="inline-flex items-center gap-2 font-bold text-brand transition-colors hover:text-brand-dark"
            >
              See all site photos <span aria-hidden="true">→</span>
            </Link>
          </div>
        )}
      </Wrap>
    </section>
  );
}
