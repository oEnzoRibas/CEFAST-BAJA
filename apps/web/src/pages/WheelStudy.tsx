import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { institutionalContent } from "../content/engineering";
import { EditorialImage } from "../design/EditorialImage";

gsap.registerPlugin(ScrollTrigger);
const WheelModel = lazy(() => import("../scene/WheelModel"));
const topics = [1, 3, 0] as const;
const chapterLength = 0.25;
const revealStart = 0.82;
export function WheelStudy() {
  const [step, setStep] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [scrollDriven, setScrollDriven] = useState(false);
  const [started, setStarted] = useState(false);
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const root = useRef<HTMLElement>(null);
  const fallback = useRef<HTMLDivElement>(null);
  const turns = useRef(0);
  const drawRef = useRef<(() => void) | null>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const progressRef = useRef(0);
  const drag = useRef<{
    id: number;
    x: number;
    y: number;
    progress: number;
    moved: boolean;
  } | null>(null);
  const active = Math.min(step, topics.length - 1);
  const topic = institutionalContent.subsystems[topics[active]];

  const applyProgress = useCallback((progress: number, canReveal: boolean) => {
    progressRef.current = progress;
    turns.current = Math.min(progress, 0.95) * 1.35;
    if (fallback.current) fallback.current.style.rotate = `${-turns.current}turn`;
    drawRef.current?.();
    setStep(
      canReveal && progress >= revealStart
        ? topics.length
        : Math.min(topics.length - 1, Math.floor(progress / chapterLength)),
    );
  }, []);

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
      ) {
        setScrollDriven(false);
        applyProgress(Math.min(progressRef.current, 0.72), false);
        return;
      }
      setScrollDriven(true);
      element.dataset.scroll = "active";
      context = gsap.context(() => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: element,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            invalidateOnRefresh: true,
            onRefresh: ({ progress }) => applyProgress(progress, true),
            onUpdate: ({ progress }) => applyProgress(progress, true),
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
          revealStart,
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
  }, [applyProgress]);

  function seek(progress: number) {
    const trigger = triggerRef.current;
    if (trigger) {
      window.scrollTo({
        top: trigger.start + (trigger.end - trigger.start) * progress,
        behavior: "instant",
      });
      ScrollTrigger.update();
    } else {
      applyProgress(progress, false);
    }
  }

  function choose(index: number) {
    seek(index === topics.length ? 1 : (index + 0.4) * chapterLength);
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      progress: progressRef.current,
      moved: false,
    };
    setDragging(true);
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const gesture = drag.current;
    if (!gesture || event.pointerId !== gesture.id) return;
    const distance = event.clientX - gesture.x;
    if (
      !gesture.moved &&
      Math.abs(distance) < Math.max(5, Math.abs(event.clientY - gesture.y))
    )
      return;
    gesture.moved = true;
    const width = event.currentTarget.clientWidth;
    const end = triggerRef.current ? 1 : 0.72;
    seek(Math.max(0, Math.min(end, gesture.progress + distance / Math.max(240, width))));
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== event.pointerId) return;
    drag.current = null;
    setDragging(false);
  }

  function turnWithKeys(event: KeyboardEvent<HTMLDivElement>) {
    const last = triggerRef.current ? topics.length : topics.length - 1;
    const keys: Record<string, number> = {
      ArrowRight: step + 1,
      ArrowUp: step + 1,
      ArrowLeft: step - 1,
      ArrowDown: step - 1,
      Home: 0,
      End: last,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    choose(Math.max(0, Math.min(last, keys[event.key])));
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
          <div
            className="wheel-grip"
            role="slider"
            tabIndex={0}
            aria-label="Girar a roda"
            aria-valuemin={1}
            aria-valuemax={topics.length + Number(scrollDriven)}
            aria-valuenow={step + 1}
            aria-valuetext={step === topics.length ? "Roda inteira" : topic.name}
            data-dragging={dragging}
            onPointerDown={startDrag}
            onPointerMove={moveDrag}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
            onLostPointerCapture={finishDrag}
            onKeyDown={turnWithKeys}
          />
        </div>
        <div className="wheel-copy">
          <span className="eyebrow">Roda off-road · ilustração 3D</span>
          <h2 id="wheel-heading">O contato com o terreno.</h2>
          <p className="wheel-instruction">Arraste a roda para girar ou use as setas.</p>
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
