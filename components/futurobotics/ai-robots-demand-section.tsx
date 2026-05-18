import { RobotsDemandChart } from "@/components/futurobotics/robots-demand-chart";
import { Button } from "@/components/ui/button";

export function AiRobotsDemandSection() {
  return (
    <section
      id="demand"
      className="border-t border-white/10 bg-black px-4 py-16 sm:px-8 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl rounded-2xl border border-white/10 bg-zinc-950/80 p-6 sm:p-10 lg:p-12">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-8">
            <div className="space-y-5">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                AI Robots Demand
              </h2>
              <div className="space-y-3 text-zinc-400">
                <p className="text-base leading-relaxed sm:text-lg">
                  Global enterprises are scaling autonomous fleets faster than
                  ever. Futurobotics helps you forecast demand, deploy units,
                  and monitor fleet performance from a single command layer.
                </p>
                <p className="text-sm leading-relaxed sm:text-base">
                  Dummy insight: Q2 pipeline shows a 34% lift in industrial
                  robotics inquiries across manufacturing and logistics hubs.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                className="h-12 rounded-lg bg-white px-8 text-base font-semibold text-black hover:bg-zinc-200"
              >
                Enquire Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-12 rounded-lg border-white/20 bg-transparent px-8 text-base font-semibold text-white hover:bg-white/10 hover:text-white"
              >
                Know More
              </Button>
            </div>
          </div>
          <RobotsDemandChart />
        </div>
      </div>
    </section>
  );
}
