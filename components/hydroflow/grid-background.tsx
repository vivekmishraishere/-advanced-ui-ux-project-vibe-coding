import { cn } from "@/lib/utils";

/** Section wrapper — grid comes from `.hydra-can-page` for seamless header alignment */
export function GridBackground({
  className,
  children,
  id,
}: {
  className?: string;
  children?: React.ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className={cn("relative", className)}>
      {children}
    </section>
  );
}
