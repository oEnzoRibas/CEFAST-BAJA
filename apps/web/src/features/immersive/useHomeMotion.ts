import { useEffect } from "react";
import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useHomeMotion(root: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let context: gsap.Context | undefined;
    const sync = () => {
      context?.revert();
      context = undefined;
      if (media.matches || document.documentElement.dataset.motion === "reduce") return;
      context = gsap.context(() => {
        gsap.fromTo(
          ".terrain-chapter img",
          { scale: 1.12, yPercent: -5 },
          {
            scale: 1,
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: ".terrain-chapter",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
        gsap.fromTo(
          ".team-chapter h2",
          { x: -45 },
          {
            x: 0,
            ease: "none",
            scrollTrigger: {
              trigger: ".team-chapter",
              start: "top bottom",
              end: "top 30%",
              scrub: true,
            },
          },
        );
      }, element);
    };
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-motion"],
    });
    media.addEventListener("change", sync);
    sync();
    return () => {
      context?.revert();
      observer.disconnect();
      media.removeEventListener("change", sync);
    };
  }, [root]);
}
