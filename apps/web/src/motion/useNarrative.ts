import { useEffect } from "react";
import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export function useNarrative(
  root: RefObject<HTMLElement | null>,
  progressRef?: RefObject<number>,
  draw?: RefObject<(() => void) | null>,
) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let context: gsap.Context | undefined;
    const sync = () => {
      context?.revert();
      context = undefined;
      if (media.matches || document.documentElement.dataset.motion === "reduce") {
        if (progressRef) progressRef.current = 0;
        draw?.current?.();
        return;
      }
      context = gsap.context(() => {
        const camera = { value: 0 };
        if (progressRef)
          gsap.to(camera, {
            value: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: "bottom bottom",
              scrub: true,
            },
            onUpdate: () => {
              progressRef.current = camera.value;
              el.style.setProperty("--journey", String(camera.value));
              draw?.current?.();
            },
          });
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((node) =>
          gsap.fromTo(
            node,
            { y: 45 },
            {
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: node,
                start: "top bottom",
                end: "top 65%",
                scrub: true,
              },
            },
          ),
        );
        const wheel = el.querySelector(".wheel-visual");
        if (wheel)
          gsap.to(".wheel-aperture", {
            rotation: 115,
            ease: "none",
            scrollTrigger: {
              trigger: wheel,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        const product = el.querySelector(".reveal-product");
        if (product)
          gsap.fromTo(
            product,
            { xPercent: 0 },
            {
              xPercent: 13,
              yPercent: -12,
              ease: "none",
              scrollTrigger: {
                trigger: ".revelation",
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        const image = el.querySelector(".reveal-image");
        if (image) {
          gsap.from(".revelation h1 > *", {
            y: 26,
            opacity: 0,
            stagger: 0.09,
            duration: 0.55,
            ease: "power2.out",
            clearProps: "opacity,transform",
          });
          gsap.to(image, {
            scale: 1.13,
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: ".revelation",
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      }, el);
    };
    sync();
    media.addEventListener("change", sync);
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-motion"],
    });
    return () => {
      context?.revert();
      observer.disconnect();
      media.removeEventListener("change", sync);
      el.style.removeProperty("--journey");
    };
  }, [root, progressRef, draw]);
}
