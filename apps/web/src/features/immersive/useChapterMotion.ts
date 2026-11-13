import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

export function useChapterMotion(
  root: RefObject<HTMLElement | null>,
  renderFrameRef: RefObject<(() => void) | null>,
) {
  const progress = useRef(0);

  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const panel = section.querySelector<HTMLElement>(".story-render");
    if (!panel) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const html = document.documentElement;
    let cleanup: (() => void) | undefined;

    const sync = () => {
      cleanup?.();
      cleanup = undefined;
      if (media.matches || html.dataset.motion === "reduce") return;

      html.dataset.storyScroll = "active";
      const lenis = new Lenis({
        autoRaf: false,
        smoothWheel: true,
        syncTouch: false,
      });
      const tick = (time: number) => lenis.raf(time * 1000);
      const offScroll = lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);

      const context = gsap.context(() => {
        gsap.utils
          .toArray<HTMLElement>(".story-chapter")
          .slice(1)
          .forEach((chapter) => {
            const copy = chapter.querySelector(".story-copy");
            if (!copy) return;
            gsap.fromTo(
              copy,
              { y: 18 },
              {
                y: 0,
                ease: "none",
                scrollTrigger: {
                  trigger: chapter,
                  start: "top 95%",
                  end: "top 50%",
                  scrub: true,
                },
              },
            );
          });
        const camera = { value: 0 };
        gsap
          .timeline({
            scrollTrigger: {
              trigger: section,
              start: "top 82px",
              end: "bottom bottom",
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          .to(
            camera,
            {
              value: 1,
              ease: "none",
              onUpdate: () => {
                progress.current = camera.value;
                section.style.setProperty(
                  "--story-progress",
                  String(camera.value),
                );
                renderFrameRef.current?.();
              },
            },
            0,
          )
          .to(panel, { scale: 1.06, yPercent: -2, ease: "none" }, 0);
        gsap.from(".story-title", {
          y: 14,
          duration: 0.55,
          ease: "power2.out",
          clearProps: "transform",
        });
      }, section);

      cleanup = () => {
        context.revert();
        gsap.ticker.remove(tick);
        offScroll();
        lenis.destroy();
        delete html.dataset.storyScroll;
        progress.current = 0;
        section.style.removeProperty("--story-progress");
        renderFrameRef.current?.();
      };
    };

    const observer = new MutationObserver(sync);
    observer.observe(html, {
      attributes: true,
      attributeFilter: ["data-motion"],
    });
    media.addEventListener("change", sync);
    sync();
    return () => {
      observer.disconnect();
      media.removeEventListener("change", sync);
      cleanup?.();
    };
  }, [root, renderFrameRef]);

  return progress;
}
