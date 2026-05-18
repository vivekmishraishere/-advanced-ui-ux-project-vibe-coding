import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Futurobotics AI — Autonomous Robot Fleets",
  description:
    "Ship faster with AI-powered robotics, fleet intelligence, and enterprise automation.",
};

export default function TwentyFirstDevLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div className="w-full overflow-x-hidden bg-black">{children}</div>;
}
