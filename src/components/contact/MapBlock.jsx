import Reveal from "../ui/Reveal";
import { mapEmbedUrl } from "../../data/site";

export default function MapBlock() {
  return (
    <Reveal className="relative mt-16 grid h-80 place-items-center overflow-hidden bg-[#e3dfd8]">
      {mapEmbedUrl ? (
        <iframe
          title="Mondi Nigeria Enterprises location"
          src={mapEmbedUrl}
          loading="lazy"
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <div className="border-l-[5px] border-brand bg-ink px-5 py-3.5 font-bold text-white">
          Mondi Nigeria Enterprises
        </div>
      )}
    </Reveal>
  );
}