import type { Metadata } from "next";
import "./hydroflow.css";

export const metadata: Metadata = {
  title: "HydroFlow — Tokenizing Hydration",
  description:
    "Blockchain-powered energy drink. Pure. Refreshing. Solana Splash.",
};

export default function HydraCanLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <link
        rel="preload"
        href="/fonts/can-font-1.woff"
        as="font"
        type="font/woff"
        crossOrigin="anonymous"
      />
      <link
        rel="preload"
        href="/fonts/mono-can.ttf"
        as="font"
        type="font/ttf"
        crossOrigin="anonymous"
      />
      <div className="hydra-can-page hydro-grid-bg min-h-screen text-[#111111] antialiased">
        {children}
      </div>
    </>
  );
}
