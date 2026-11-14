import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

// Drive Lenis only while it has a scroll gesture to settle.
export function useSmoothScroll() {
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = matchMedia("(pointer: fine)");
    let stop: (() => void) | undefined;
    function sync() {
      stop?.();
      stop = undefined;
      if (
        motion.matches ||
        !pointer.matches ||
        document.documentElement.dataset.motion === "reduce"
      )
        return;
      const lenis = new Lenis({ autoRaf: false, smoothWheel: true, anchors: false });
      let frame = 0;
      function wake() {
        if (!frame && !document.hidden) frame = requestAnimationFrame(tick);
      }
      function tick(time: number) {
        frame = 0;
        lenis.raf(time);
        if (lenis.isScrolling === "smooth") wake();
      }
      const unsubscribe = lenis.on("scroll", () => ScrollTrigger.update());
      window.addEventListener("wheel", wake, { passive: true });
      const onVisibility = () => {
        if (document.hidden) {
          cancelAnimationFrame(frame);
          frame = 0;
          lenis.stop();
        } else lenis.start();
      };
      document.addEventListener("visibilitychange", onVisibility);
      document.documentElement.dataset.smoothScroll = "active";
      stop = () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("wheel", wake);
        document.removeEventListener("visibilitychange", onVisibility);
        unsubscribe();
        lenis.destroy();
        delete document.documentElement.dataset.smoothScroll;
      };
    }
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-motion"],
    });
    motion.addEventListener("change", sync);
    pointer.addEventListener("change", sync);
    sync();
    return () => {
      stop?.();
      observer.disconnect();
      motion.removeEventListener("change", sync);
      pointer.removeEventListener("change", sync);
    };
  }, []);
}
