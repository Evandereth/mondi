import Reveal from "../ui/Reveal";
import { mapEmbedUrl } from "../../data/site";

export default function MapBlock() {
  if (!mapEmbedUrl) return null;

  return (
    <Reveal className="relative mt-12 grid h-80 place-items-center overflow-hidden rounded-2xl bg-[#e3dfd8]">
      <iframe
        title="Mondi Nigeria Enterprises location"
        src={mapEmbedUrl}
        loading="lazy"
        className="absolute inset-0 h-full w-full border-0"
      />
    </Reveal>
  );
}