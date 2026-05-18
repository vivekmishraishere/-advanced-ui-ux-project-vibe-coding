import { PARTNERS } from "./data";

export function PartnerStrip() {
  const items = [...PARTNERS, ...PARTNERS];

  return (
    <section
      id="partners"
      className="overflow-hidden border-y border-[#DDDDDD] bg-white"
      aria-label="Partner logos"
    >
      <div className="hydro-marquee flex w-max">
        {items.map((partner, i) => (
          <div
            key={`${partner.name}-${i}`}
            className="flex min-w-[160px] items-center justify-center gap-2 border-r border-[#DDDDDD] px-8 py-5 font-mono text-sm text-[#111111] sm:min-w-[200px]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded border border-[#DDDDDD] text-[10px] font-bold">
              {partner.abbr.slice(0, 2)}
            </span>
            {partner.name}
          </div>
        ))}
      </div>
    </section>
  );
}
