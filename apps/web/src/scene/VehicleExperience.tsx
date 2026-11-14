import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { approvedModel, prototype } from "./modelManifest";
import { vehicleImages } from "../content/institution";

const Renderer = lazy(() => import("./CadRenderer"));

export function VehicleExperience() {
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);
  const model = approvedModel(prototype, location.origin);

  useEffect(() => {
    const element = stage.current;
    if (!element || !model) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setActive(true);
        observer.disconnect();
      },
      { rootMargin: "160px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [model]);

  return (
    <div className="vehicle-experience" ref={stage}>
      {!ready && (
        <img
          className="vehicle-poster"
          src={vehicleImages[0].src}
          alt={vehicleImages[0].alt}
          width="1440"
          height="810"
          loading="lazy"
        />
      )}
      {model && active && (
        <Suspense fallback={null}>
          <Renderer model={model} onReady={setReady} />
        </Suspense>
      )}
    </div>
  );
}
