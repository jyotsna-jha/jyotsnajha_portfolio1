import type { StaticImageData } from "next/image";
import { ZoomImage } from "./zoom-image";

type Shot = { image: StaticImageData; alt: string };

/** Desktop screenshot in a browser window, with the phone version, if there is one, overlapping its corner. */
export function BrowserShot({ desktop, phone, address }: { desktop: Shot; phone?: Shot; address?: string }) {
  return (
    <div className={`relative w-[min(95%,152cqh)] ${phone ? "mb-[5%]" : ""}`}>
      <div className={`border-2 bg-white shadow-[0.4rem_0.4rem_0_var(--color-ink)] ${phone ? "w-[93%]" : ""}`}>
        <div className="flex h-5 items-center gap-1.5 border-b-2 bg-cream px-2 lg:h-8 lg:gap-2 lg:px-3">
          {["bg-primary", "bg-highlight", "bg-extra"].map((tint) => (
            <span key={tint} className={`size-2 rounded-full border lg:size-3 lg:border-[1.5px] ${tint}`} />
          ))}
          {address && (
            <span className="ml-2 rounded-full border bg-white px-2.5 text-ink text-[0.5rem] leading-[1.5] font-medium lg:px-4 lg:text-xs lg:leading-[1.45]">
              {address}
            </span>
          )}
        </div>
        <ZoomImage {...desktop} sizes="(min-width: 1024px) 50vw, 88vw" />
      </div>
      {phone && <PhoneShot {...phone} className="absolute right-0 -bottom-[13%] w-[22%]" />}
    </div>
  );
}

function PhoneShot({ image, alt, className }: Shot & { className: string }) {
  return (
    <div
      className={`overflow-hidden rounded-[0.6rem] border-2 bg-white p-[3px] shadow-[0.3rem_0.3rem_0_var(--color-ink)] transition-transform duration-300 motion-safe:group-hover:-translate-y-2 lg:rounded-[1.1rem] lg:p-1.5 ${className}`}
    >
      <ZoomImage image={image} alt={alt} sizes="(min-width: 1024px) 15vw, 30vw" className="rounded-[0.35rem] lg:rounded-[0.7rem]" />
    </div>
  );
}

const keys = [
  ["A", "left-[9%] top-[17%] -rotate-12 bg-primary"],
  ["S", "left-[21%] top-[42%] rotate-6 bg-white"],
  ["D", "left-[8%] top-[66%] -rotate-6 bg-extra"],
  ["J", "right-[21%] top-[16%] rotate-6 bg-white"],
  ["K", "right-[8%] top-[40%] -rotate-6 bg-extra"],
  ["L", "right-[20%] top-[66%] rotate-12 bg-primary"],
] as const;

/** Phone screenshot between loose keyboard keys, for the typing site. */
export function TypingShot({ image, alt }: Shot) {
  return (
    <>
      {keys.map(([letter, place]) => (
        <span
          key={letter}
          aria-hidden
          className={`hard-shadow absolute grid size-10 place-items-center rounded-lg border-2 font-display text-lg font-medium lg:size-[4.5rem] lg:rounded-xl lg:text-[1.9rem] ${place}`}
        >
          {letter}
        </span>
      ))}
      <PhoneShot image={image} alt={alt} className="relative w-[min(33%,46cqh)]" />
    </>
  );
}
