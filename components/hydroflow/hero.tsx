import { GridBackground } from "./grid-background";
import { HeroDashLine } from "./hero-dash-line";
import { HeroPartnerBar } from "./hero-partner-bar";
import { HeroScrollCan } from "./hero-scroll-can";

export function HydroHero() {
  return (
    <GridBackground id="home" className="hydro-hero-section">
      <section
        id="hydro-hero"
        className="hydro-hero-scroll relative"
        aria-label="Hero"
      >
        <div className="hydro-hero-sticky">
          <div className="hydro-hero-stack pointer-events-none">
            <div className="hydro-hero-headline-wrap">
              <h1
                className="hydro-hero-headline select-none text-center uppercase text-[#111111]"
                aria-label="Tokenizing Hydration"
              >
                <span className="block">TOKENIZING</span>
                <span className="block">HYDRATION</span>
              </h1>
            </div>

            <div className="hydro-hero-canvas-wrap" aria-hidden>
              <HeroScrollCan />
            </div>
          </div>

          {/* Above partner bar — always visible */}
          <div className="hydro-hero-tagline pointer-events-none">
            <HeroDashLine className="hydro-hero-dash-svg text-[#666666]" />
            <p className="font-mono text-[10px] tracking-[0.32em] text-[#111111] sm:text-xs md:text-sm">
              PURE . REFRESHING . BLOCKCHAIN-POWERED.
            </p>
            <HeroDashLine className="hydro-hero-dash-svg text-[#666666]" />
          </div>

          <div className="pointer-events-auto hydro-hero-partners">
            <HeroPartnerBar />
          </div>
        </div>
      </section>
    </GridBackground>
  );
}
