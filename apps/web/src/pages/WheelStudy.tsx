import { useState } from "react";
import { institutionalContent } from "../content/engineering";
import { vehicleImages } from "../content/institution";
import { EditorialImage } from "../design/EditorialImage";

const topics = [1, 3, 0] as const;
export function WheelStudy() {
  const [active, setActive] = useState<number>(1);
  const topic = institutionalContent.subsystems[active];
  return (
    <section className="wheel-study" id="roda" aria-labelledby="wheel-heading">
      <div className="wheel-visual">
        <div className="wheel-aperture">
          <EditorialImage
            variant="side"
            alt="Recorte da roda dianteira no render lateral oficial"
            fallback={vehicleImages[2].src}
            loading="lazy"
            sizes="(max-width: 650px) 130vw, 75vw"
          />
        </div>
        <div className="wheel-ring" aria-hidden="true" />
        <div className="wheel-topics" role="group" aria-label="Sistemas ligados à roda">
          {topics.map((index, i) => (
            <button
              className={`wheel-topic wheel-topic-${i}`}
              key={index}
              type="button"
              aria-pressed={index === active}
              onClick={() => setActive(index)}
            >
              {institutionalContent.subsystems[index].name}
            </button>
          ))}
        </div>
      </div>
      <div className="wheel-copy" data-reveal>
        <span className="eyebrow">Engenharia / Roda dianteira</span>
        <h2 id="wheel-heading">O contato com o terreno.</h2>
        <div aria-live="polite">
          <h3>{topic.name}</h3>
          <p>{topic.description}</p>
          <p>{topic.relationship}</p>
        </div>
        <a className="text-link" href="#maquina">
          Da roda à montagem 3D ↓
        </a>
      </div>
    </section>
  );
}
