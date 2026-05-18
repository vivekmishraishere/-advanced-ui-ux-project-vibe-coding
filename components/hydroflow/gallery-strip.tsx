import Image from "next/image";
import { GALLERY_IMAGES } from "./data";
import { GridBackground } from "./grid-background";

export function GalleryStrip() {
  const loopItems = [...GALLERY_IMAGES, ...GALLERY_IMAGES];

  return (
    <GridBackground className="overflow-hidden border-t border-[#DDDDDD] py-16 md:py-20">
      <div className="relative hydro-gallery-fade">
        <div className="hydro-gallery-marquee flex w-max gap-4 px-4 md:gap-5 md:px-6">
          {loopItems.map((img, i) => (
            <article
              key={`${img.id}-${i}`}
              className="relative aspect-square w-[min(72vw,280px)] shrink-0 overflow-hidden rounded-2xl border border-[#111111] md:w-[300px]"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover saturate-[0.92] brightness-[0.97] contrast-[1.02]"
                sizes="(max-width: 768px) 72vw, 300px"
                loading={i < 4 ? "eager" : "lazy"}
              />
            </article>
          ))}
        </div>

        <span
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#EBEBEB] to-transparent md:w-28"
          aria-hidden
        />
        <span
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#EBEBEB] to-transparent md:w-28"
          aria-hidden
        />
      </div>
    </GridBackground>
  );
}
