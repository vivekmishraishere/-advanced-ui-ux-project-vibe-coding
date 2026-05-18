import Link from "next/link";
import {
  AtSign,
  Camera,
  Code,
  Globe,
  Mail,
  MapPin,
  Phone,
  Play,
  Share2,
  type LucideIcon,
} from "lucide-react";

const companyLinks = [
  { label: "About Us", href: "#" },
  { label: "Careers", href: "#" },
  { label: "Press Kit", href: "#" },
  { label: "Partners", href: "#" },
];

const policyLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Cookie Policy", href: "#" },
  { label: "Security", href: "#" },
];

const socialLinks: {
  label: string;
  href: string;
  icon: LucideIcon;
}[] = [
  { label: "LinkedIn", href: "https://linkedin.com", icon: Globe },
  { label: "Twitter", href: "https://twitter.com", icon: AtSign },
  { label: "YouTube", href: "https://youtube.com", icon: Play },
  { label: "Instagram", href: "https://instagram.com", icon: Camera },
  { label: "GitHub", href: "https://github.com", icon: Code },
  { label: "Share", href: "#", icon: Share2 },
];

export function SiteFooter() {
  return (
    <footer
      id="footer"
      className="border-t border-white/10 bg-black text-zinc-300"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4 lg:col-span-1">
            <p className="text-sm font-bold tracking-[0.2em] text-white">
              FUTUROBOTICS.AI
            </p>
            <p className="text-sm leading-relaxed text-zinc-400">
              Building the next generation of autonomous robot fleets for
              enterprise logistics, manufacturing, and smart cities.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Policies
            </h3>
            <ul className="space-y-2.5">
              {policyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-zinc-500" />
                <span>1200 Innovation Drive, Austin, TX 78701</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="size-4 shrink-0 text-zinc-500" />
                <a href="tel:+15125550199" className="hover:text-white">
                  +1 (512) 555-0199
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-4 shrink-0 text-zinc-500" />
                <a
                  href="mailto:hello@futurobotics.ai"
                  className="hover:text-white"
                >
                  hello@futurobotics.ai
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-zinc-500">
            © {new Date().getFullYear()} Futurobotics AI. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs text-zinc-500">Follow us</span>
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="inline-flex size-9 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-colors hover:border-white/30 hover:bg-white/5 hover:text-white"
              >
                <Icon className="size-4" aria-hidden />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
