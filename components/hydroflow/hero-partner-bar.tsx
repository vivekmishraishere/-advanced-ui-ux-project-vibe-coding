import { PARTNERS } from "./data";
import {
  BnbLogo,
  ChainlinkLogo,
  OkxLogo,
  TronLogo,
} from "./partner-logos";

const LOGO_MAP = {
  Chainlink: ChainlinkLogo,
  TRON: TronLogo,
  BNB: BnbLogo,
  OKX: OkxLogo,
} as const;

/** Static partner bar — matches reference (not a marquee). */
export function HeroPartnerBar() {
  const row = [...PARTNERS, PARTNERS[0]];

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 md:px-6">
      <div
        className="grid grid-cols-5 overflow-hidden rounded-2xl border border-[#111111] bg-white"
        aria-label="Partner logos"
      >
        {row.map((partner, i) => {
          const Logo = LOGO_MAP[partner.name as keyof typeof LOGO_MAP];
          return (
            <div
              key={`${partner.name}-${i}`}
              className="flex items-center justify-center gap-2.5 border-r border-[#111111] px-3 py-5 last:border-r-0 sm:gap-3 sm:px-5"
            >
              <Logo className="h-6 w-6 shrink-0 text-[#111111] sm:h-7 sm:w-7" />
              <span className="font-mono text-[10px] font-medium tracking-wide text-[#111111] sm:text-xs md:text-sm">
                {partner.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
