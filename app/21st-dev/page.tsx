import { AiRobotsDemandSection } from "@/components/futurobotics/ai-robots-demand-section";
import { Gsap21stDevRoot } from "@/components/futurobotics/gsap-21st-dev-root";
import { SiteFooter } from "@/components/futurobotics/site-footer";
import { SiteHeader } from "@/components/futurobotics/site-header";
import { HeroScrollDemo } from "@/components/hero-scroll-demo";
import { SplineSceneBasic } from "@/components/spline-scene-basic";

export default function TwentyFirstDevPage() {
  return (
    <Gsap21stDevRoot>
      <SiteHeader />
      <main className="w-full overflow-x-hidden bg-black">
        <SplineSceneBasic />
        <HeroScrollDemo />
        <AiRobotsDemandSection />
      </main>
      <SiteFooter />
    </Gsap21stDevRoot>
  );
}
