"use client";

import { type RefObject, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const scrollOnce = (trigger: Element, start = "top 85%") => ({
  scrollTrigger: {
    trigger,
    start,
    toggleActions: "play none none none",
    once: true,
    markers: false,
  },
});

export function use21stDevGsap(rootRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // —— Hero (Spline): on-load reveal for copy + 3D media ——
      const hero = root.querySelector<HTMLElement>("main > section");
      if (hero) {
        const heroHeading = hero.querySelector("h1");
        const heroBody = hero.querySelector("p");
        const heroCtas = hero.querySelectorAll("button");
        const heroMedia = hero.querySelector<HTMLElement>(
          ".flex-1.overflow-hidden",
        );

        const heroTargets = [heroHeading, heroBody, ...heroCtas, heroMedia].filter(
          Boolean,
        ) as Element[];

        mm.add("(min-width: 768px)", () => {
          gsap.set(heroTargets, { willChange: "transform, opacity, filter" });

          const heroTl = gsap.timeline({
            defaults: { ease: "power3.out" },
            onComplete: () => {
              gsap.set(heroTargets, { clearProps: "will-change" });
              if (heroHeading) gsap.set(heroHeading, { clearProps: "filter" });
            },
          });

          if (heroHeading) {
            heroTl.from(heroHeading, {
              opacity: 0,
              y: 40,
              filter: "blur(6px)",
              duration: 1,
              ease: "power3.out",
            });
          }
          if (heroBody) {
            heroTl.fromTo(
              heroBody,
              { opacity: 0, y: 20 },
              { opacity: 0.85, y: 0, duration: 0.8, ease: "power2.out" },
              "-=0.6",
            );
          }
          if (heroCtas.length) {
            heroTl.from(
              heroCtas,
              {
                opacity: 0,
                y: 16,
                duration: 0.6,
                ease: "back.out(1.4)",
                stagger: 0.1,
              },
              "-=0.5",
            );
          }
          if (heroMedia) {
            heroTl.from(
              heroMedia,
              {
                opacity: 0,
                y: 30,
                scale: 0.97,
                duration: 1,
                ease: "power2.out",
                force3D: true,
              },
              "-=0.8",
            );
          }
        });

        mm.add("(max-width: 767px)", () => {
          gsap.set(heroTargets, { willChange: "transform, opacity" });

          const heroTl = gsap.timeline({
            onComplete: () => {
              gsap.set(heroTargets, { clearProps: "will-change" });
            },
          });

          if (heroHeading) {
            heroTl.from(heroHeading, {
              opacity: 0,
              y: 40,
              duration: 1,
              ease: "power3.out",
            });
          }
          if (heroBody) {
            heroTl.fromTo(
              heroBody,
              { opacity: 0, y: 20 },
              { opacity: 0.85, y: 0, duration: 0.8, ease: "power2.out" },
              "-=0.6",
            );
          }
          if (heroCtas.length) {
            heroTl.from(
              heroCtas,
              {
                opacity: 0,
                y: 16,
                duration: 0.6,
                ease: "back.out(1.4)",
                stagger: 0.1,
              },
              "-=0.5",
            );
          }
          if (heroMedia) {
            heroTl.from(
              heroMedia,
              {
                opacity: 0,
                y: 24,
                scale: 0.98,
                duration: 0.85,
                ease: "power2.out",
                force3D: true,
              },
              "-=0.7",
            );
          }
        });
      }

      // —— Scroll video: title + media (opacity on heading avoids Framer translateY conflict) ——
      const scrollSection = root.querySelector<HTMLElement>(
        "main > section:nth-of-type(2)",
      );
      if (scrollSection) {
        const scrollHeading = scrollSection.querySelector("h2");
        const scrollVideo = scrollSection.querySelector("video");

        mm.add("(min-width: 768px)", () => {
          const scrollTl = gsap.timeline({
            ...scrollOnce(scrollSection, "top 80%"),
          });

          if (scrollHeading) {
            // Opacity + blur only — Framer controls parent translateY on scroll
            scrollTl.from(scrollHeading, {
              opacity: 0,
              filter: "blur(6px)",
              duration: 1,
              ease: "power3.out",
              onComplete: () => {
                gsap.set(scrollHeading, { clearProps: "filter" });
              },
            });
          }
          if (scrollVideo) {
            scrollTl.from(
              scrollVideo,
              {
                opacity: 0,
                y: 30,
                scale: 0.97,
                duration: 1,
                ease: "power2.out",
                force3D: true,
              },
              "-=0.5",
            );
          }
        });

        mm.add("(max-width: 767px)", () => {
          const scrollTl = gsap.timeline({
            ...scrollOnce(scrollSection, "top 85%"),
          });

          if (scrollHeading) {
            scrollTl.from(scrollHeading, {
              opacity: 0,
              duration: 0.9,
              ease: "power3.out",
            });
          }
          if (scrollVideo) {
            scrollTl.from(
              scrollVideo,
              {
                opacity: 0,
                y: 20,
                scale: 0.98,
                duration: 0.85,
                ease: "power2.out",
                force3D: true,
              },
              "-=0.45",
            );
          }
        });
      }

      // —— Demand: heading, body, CTAs, chart card ——
      const demand = root.querySelector<HTMLElement>("#demand");
      if (demand) {
        const demandHeading = demand.querySelector("h2");
        const demandBody = demand.querySelectorAll("p");
        const demandCtas = demand.querySelectorAll("button");
        const demandChart = demand.querySelector<HTMLElement>(".shadow-xl");

        mm.add("(min-width: 768px)", () => {
          const demandTl = gsap.timeline({
            ...scrollOnce(demand, "top 80%"),
          });

          if (demandHeading) {
            demandTl.from(demandHeading, {
              opacity: 0,
              y: 40,
              filter: "blur(6px)",
              duration: 1,
              ease: "power3.out",
              onComplete: () => {
                gsap.set(demandHeading, { clearProps: "filter" });
              },
            });
          }
          if (demandBody.length) {
            demandTl.fromTo(
              demandBody,
              { opacity: 0, y: 20 },
              {
                opacity: 0.85,
                y: 0,
                duration: 0.8,
                ease: "power2.out",
                stagger: 0.1,
              },
              "-=0.6",
            );
          }
          if (demandCtas.length) {
            demandTl.from(
              demandCtas,
              {
                opacity: 0,
                y: 16,
                duration: 0.6,
                ease: "back.out(1.4)",
                stagger: 0.1,
              },
              "-=0.5",
            );
          }
          if (demandChart) {
            demandTl.from(
              demandChart,
              {
                opacity: 0,
                y: 40,
                scale: 0.97,
                duration: 1,
                ease: "power2.out",
                force3D: true,
              },
              "-=0.55",
            );
          }
        });

        mm.add("(max-width: 767px)", () => {
          const demandTl = gsap.timeline({
            ...scrollOnce(demand, "top 85%"),
          });

          if (demandHeading) {
            demandTl.from(demandHeading, {
              opacity: 0,
              y: 32,
              duration: 0.9,
              ease: "power3.out",
            });
          }
          if (demandBody.length) {
            demandTl.fromTo(
              demandBody,
              { opacity: 0, y: 16 },
              {
                opacity: 0.85,
                y: 0,
                duration: 0.75,
                ease: "power2.out",
                stagger: 0.08,
              },
              "-=0.55",
            );
          }
          if (demandCtas.length) {
            demandTl.from(
              demandCtas,
              {
                opacity: 0,
                y: 14,
                duration: 0.55,
                ease: "back.out(1.4)",
                stagger: 0.08,
              },
              "-=0.45",
            );
          }
          if (demandChart) {
            demandTl.from(
              demandChart,
              {
                opacity: 0,
                y: 28,
                scale: 0.98,
                duration: 0.85,
                ease: "power2.out",
                force3D: true,
              },
              "-=0.5",
            );
          }
        });

      }

      // —— Footer: brand, columns, divider line, social icons ——
      const footer = root.querySelector<HTMLElement>("#footer");
      if (footer) {
        const footerBrand = footer.querySelector<HTMLElement>(
          ".grid > div:first-child",
        );
        const footerColumns = footer.querySelectorAll<HTMLElement>(
          ".grid > div:not(:first-child)",
        );
        const footerDivider = footer.querySelector<HTMLElement>(
          ".mt-12.border-t",
        );
        const footerSocial = footer.querySelectorAll<HTMLElement>(
          ".mt-12 a[aria-label]",
        );
        const footerCopyright = footer.querySelector<HTMLElement>(
          ".mt-12 p.text-xs",
        );

        mm.add("(min-width: 768px)", () => {
          const footerTl = gsap.timeline({
            ...scrollOnce(footer, "top 85%"),
          });

          if (footerBrand) {
            footerTl.from(footerBrand, {
              opacity: 0,
              y: 40,
              filter: "blur(6px)",
              duration: 1,
              ease: "power3.out",
              onComplete: () => {
                gsap.set(footerBrand, { clearProps: "filter" });
              },
            });
          }
          if (footerColumns.length) {
            footerTl.from(
              footerColumns,
              {
                opacity: 0,
                y: 40,
                duration: 0.75,
                ease: "power2.out",
                stagger: 0.1,
              },
              "-=0.6",
            );
          }
          if (footerDivider) {
            footerTl.from(
              footerDivider,
              {
                scaleX: 0,
                transformOrigin: "left center",
                duration: 0.9,
                ease: "power3.inOut",
              },
              "-=0.4",
            );
          }
          if (footerCopyright) {
            footerTl.fromTo(
              footerCopyright,
              { opacity: 0, y: 20 },
              { opacity: 0.85, y: 0, duration: 0.8, ease: "power2.out" },
              "-=0.5",
            );
          }
          if (footerSocial.length) {
            footerTl.from(
              footerSocial,
              {
                opacity: 0,
                y: 20,
                duration: 0.75,
                ease: "power2.out",
                stagger: 0.05,
              },
              "-=0.55",
            );
          }
        });

        mm.add("(max-width: 767px)", () => {
          const footerTl = gsap.timeline({
            ...scrollOnce(footer, "top 85%"),
          });

          if (footerBrand) {
            footerTl.from(footerBrand, {
              opacity: 0,
              y: 28,
              duration: 0.85,
              ease: "power3.out",
            });
          }
          if (footerColumns.length) {
            footerTl.from(
              footerColumns,
              {
                opacity: 0,
                y: 28,
                duration: 0.7,
                ease: "power2.out",
                stagger: 0.08,
              },
              "-=0.5",
            );
          }
          if (footerDivider) {
            footerTl.from(
              footerDivider,
              {
                scaleX: 0,
                transformOrigin: "left center",
                duration: 0.8,
                ease: "power3.inOut",
              },
              "-=0.35",
            );
          }
          if (footerCopyright) {
            footerTl.from(
              footerCopyright,
              { opacity: 0, y: 16, duration: 0.7, ease: "power2.out" },
              "-=0.45",
            );
          }
          if (footerSocial.length) {
            footerTl.from(
              footerSocial,
              {
                opacity: 0,
                y: 16,
                duration: 0.65,
                ease: "power2.out",
                stagger: 0.05,
              },
              "-=0.5",
            );
          }
        });
      }
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const refreshTimer = window.setTimeout(refresh, 800);

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, [rootRef]);
}
