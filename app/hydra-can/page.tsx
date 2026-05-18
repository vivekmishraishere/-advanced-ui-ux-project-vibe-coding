import dynamic from "next/dynamic";
import { HydroNavbar } from "@/components/hydroflow/navbar";
import { HydroHero } from "@/components/hydroflow/hero";

const ProductDetail = dynamic(
  () =>
    import("@/components/hydroflow/product-detail").then((m) => m.ProductDetail),
  { loading: () => <SectionSkeleton /> },
);

const ScanTradeSection = dynamic(
  () =>
    import("@/components/hydroflow/scan-trade").then((m) => m.ScanTradeSection),
  { loading: () => <SectionSkeleton /> },
);

const Testimonials = dynamic(
  () =>
    import("@/components/hydroflow/testimonials").then((m) => m.Testimonials),
  { loading: () => <SectionSkeleton /> },
);

const GalleryStrip = dynamic(
  () =>
    import("@/components/hydroflow/gallery-strip").then((m) => m.GalleryStrip),
  { loading: () => <SectionSkeleton /> },
);

const FAQ = dynamic(
  () => import("@/components/hydroflow/faq").then((m) => m.FAQ),
  { loading: () => <SectionSkeleton /> },
);

function SectionSkeleton() {
  return <div className="min-h-[200px] bg-[#EBEBEB]" aria-hidden />;
}

export default function HydraCanPage() {
  return (
    <>
      <HydroNavbar />
      <main>
        <HydroHero />
        <ProductDetail />
        <ScanTradeSection />
        <Testimonials />
        <GalleryStrip />
        <FAQ />
      </main>
    </>
  );
}
