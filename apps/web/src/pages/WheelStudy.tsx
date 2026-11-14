import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { institutionalContent } from "../content/engineering";
import { EditorialImage } from "../design/EditorialImage";

gsap.registerPlugin(ScrollTrigger);
const WheelModel = lazy(() => import("../scene/WheelModel"));
const topics = [1, 3, 0] as const;
const chapterLength = 0.25;
export function WheelStudy() {
  const [active, setActive] = useState(0);
  const [started, setStarted] = useState(false);
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const root = useRef<HTMLElement>(null);
  const fallback = useRef<HTMLDivElement>(null);
  const turns = useRef(0);
  const drawRef = useRef<(() => void) | null>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const topic = institutionalContent.subsystems[topics[active]];

  function rotate(value: number) {
    turns.current = value;
    if (fallback.current) fallback.current.style.rotate = `${-value}turn`;
    drawRef.current?.();
  }

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setStarted(true);
        observer.disconnect();
      },
      { rootMargin: "220px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce), (max-height: 580px)");
    let context: gsap.Context | undefined;
    function sync() {
      context?.revert();
      triggerRef.current = null;
      element?.removeAttribute("data-scroll");
      if (
        !element ||
        reduced.matches ||
        document.documentElement.dataset.motion === "reduce"
      )
        return;
      element.dataset.scroll = "active";
      context = gsap.context(() => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: element,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: ({ progress }) => {
              rotate(Math.min(progress, 0.95) * 1.35);
              setActive(
                Math.min(topics.length - 1, Math.floor(progress / chapterLength)),
              );
            },
          },
        });
        triggerRef.current = timeline.scrollTrigger ?? null;
        timeline.to(".wheel-ground", { opacity: 0, duration: 0.28, ease: "none" }, 0);
        timeline.to(
          ".wheel-copy, .wheel-topics",
          { autoAlpha: 0, duration: 0.1, ease: "none" },
          0.72,
        );
        timeline.to(
          ".wheel-visual",
          { "--wheel-lift": "-50svh", duration: 0.15, ease: "power1.inOut" },
          0.82,
        );
        timeline.set(".wheel-visual", { "--wheel-lift": "-50svh" }, 1);
      }, element);
    }
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-motion"],
    });
    reduced.addEventListener("change", sync);
    return () => {
      context?.revert();
      triggerRef.current = null;
      observer.disconnect();
      reduced.removeEventListener("change", sync);
    };
  }, []);

  function choose(index: number) {
    setActive(index);
    const trigger = triggerRef.current;
    if (trigger) {
      window.scrollTo({
        top:
          trigger.start + (trigger.end - trigger.start) * ((index + 0.4) * chapterLength),
        behavior: "instant",
      });
    } else {
      rotate(index / 6);
    }
  }

  return (
    <section ref={root} className="wheel-study" id="roda" aria-labelledby="wheel-heading">
      <div className="wheel-stage">
        <div className="wheel-ground" aria-hidden="true" />
        <div className="wheel-visual">
          {!ready && (
            <div ref={fallback} className="wheel-fallback">
              <EditorialImage
                variant="wheel"
                alt="Roda dianteira recortada do render oficial do Baja"
                loading="lazy"
                sizes="560px"
              />
            </div>
          )}
          {started && (
            <Suspense fallback={null}>
              <WheelModel turns={turns} drawRef={drawRef} ready={onReady} />
            </Suspense>
          )}
        </div>
        <div className="wheel-copy">
          <span className="eyebrow">Roda off-road · ilustração 3D</span>
          <h2 id="wheel-heading">O contato com o terreno.</h2>
          <div className="wheel-detail" aria-live="polite">
            <h3>{topic.name}</h3>
            <p>{topic.description}</p>
            <p>{topic.relationship}</p>
          </div>
          <a className="text-link" href="#maquina">
            Veja a montagem do Baja ↓
          </a>
        </div>
        <div className="wheel-topics" role="group" aria-label="Sistemas ligados à roda">
          {topics.map((index, chapter) => (
            <button
              className="wheel-topic"
              key={index}
              type="button"
              aria-pressed={chapter === active}
              data-reached={chapter <= active}
              onClick={() => choose(chapter)}
            >
              <span>
                <small aria-hidden="true">0{chapter + 1}</small>
                {institutionalContent.subsystems[index].name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
