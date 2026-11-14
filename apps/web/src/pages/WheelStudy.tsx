import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { institutionalContent } from "../content/engineering";
import { EditorialImage } from "../design/EditorialImage";

gsap.registerPlugin(ScrollTrigger);
const WheelModel = lazy(() => import("../scene/WheelModel"));
const topics = [1, 3, 0] as const;
const revealStart = 0.82;
export function WheelStudy() {
  const [step, setStep] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [started, setStarted] = useState(false);
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const root = useRef<HTMLElement>(null);
  const fallback = useRef<HTMLDivElement>(null);
  const grip = useRef<HTMLDivElement>(null);
  const turns = useRef(0);
  const drawRef = useRef<(() => void) | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const progressRef = useRef(0);
  const drag = useRef<{
    id: number;
    x: number;
    y: number;
    turns: number;
    moved: boolean;
  } | null>(null);
  const active = step;
  const topic = institutionalContent.subsystems[topics[active]];

  const rotate = useCallback((value: number) => {
    turns.current = value;
    if (fallback.current) fallback.current.style.rotate = `${-turns.current}turn`;
    if (grip.current) grip.current.dataset.turns = String(value);
    drawRef.current?.();
    const phase = ((value % 1) + 1) % 1;
    setStep(Math.min(topics.length - 1, Math.floor(phase * topics.length)));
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
      timelineRef.current = null;
      element?.removeAttribute("data-scroll");
      if (
        !element ||
        reduced.matches ||
        document.documentElement.dataset.motion === "reduce"
      ) {
        return;
      }
      element.dataset.scroll = "active";
      context = gsap.context(() => {
        const timeline = gsap.timeline({ paused: true });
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
        timelineRef.current = timeline;
        const trigger = ScrollTrigger.create({
          trigger: element,
          start: "top top",
          end: "bottom bottom",
          onUpdate: ({ progress }) => {
            timeline.progress(progress);
            const delta = progress - progressRef.current;
            progressRef.current = progress;
            rotate(turns.current + delta * 1.35);
            setStep(Math.min(topics.length - 1, Math.floor(progress / 0.25)));
          },
        });
        progressRef.current = trigger.progress;
        timeline.progress(trigger.progress);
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
      timelineRef.current = null;
      observer.disconnect();
      reduced.removeEventListener("change", sync);
    };
  }, [rotate]);

  function choose(index: number) {
    const phase = ((turns.current % 1) + 1) % 1;
    rotate(turns.current + (index + 0.4) / topics.length - phase);
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      turns: turns.current,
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
    rotate(gesture.turns + distance / Math.max(240, width));
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== event.pointerId) return;
    drag.current = null;
    setDragging(false);
  }

  function turnWithKeys(event: KeyboardEvent<HTMLDivElement>) {
    const last = topics.length - 1;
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
    if (event.key === "Home" || event.key === "End") choose(keys[event.key]);
    else
      rotate(
        turns.current +
          (event.key === "ArrowRight" || event.key === "ArrowUp" ? 1 : -1) /
            topics.length,
      );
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
            ref={grip}
            role="slider"
            tabIndex={0}
            aria-label="Girar a roda"
            aria-valuemin={1}
            aria-valuemax={topics.length}
            aria-valuenow={step + 1}
            aria-valuetext={topic.name}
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
