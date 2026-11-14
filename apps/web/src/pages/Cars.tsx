import { useRef, useState } from "react";
import { VehicleExperience } from "../scene/VehicleExperience";
import { vehicleImages } from "../content/institution";
import { institutionalContent } from "../content/engineering";
export default function Cars() {
  const progress = useRef(0),
    draw = useRef<(() => void) | null>(null);
  const [angle, setAngle] = useState(0),
    [photo, setPhoto] = useState(0),
    [system, setSystem] = useState(0);
  const selected = institutionalContent.subsystems[system];
  return (
    <article className="cars-page">
      <header className="lab-heading pad">
        <span className="eyebrow">CEFAST / LABORATÓRIO DO VEÍCULO</span>
        <h1>
          POR DENTRO
          <br />
          <em>DA MÁQUINA.</em>
        </h1>
        <p>Montagem oficial · ASSEMBLY_3 v3</p>
      </header>
      <section className="lab-view">
        <VehicleExperience progress={progress} draw={draw} interactive />
        <div className="angle-control">
          <div className="views" aria-label="Vistas predefinidas">
            {[
              [0, "Frontal"],
              [50, "Lateral"],
              [100, "Traseira"],
            ].map(([value, label]) => (
              <button
                key={label}
                onClick={() => {
                  setAngle(Number(value));
                  progress.current = Number(value) / 100;
                  draw.current?.();
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <label>
            Enquadramento{" "}
            <input
              type="range"
              min="0"
              max="100"
              value={angle}
              onChange={(e) => {
                const v = Number(e.target.value);
                setAngle(v);
                progress.current = v / 100;
                draw.current?.();
              }}
            />
          </label>
        </div>
      </section>
      <span id="subsistemas" />
      <section id="sistemas" className="system-workbench pad">
        <span className="eyebrow">SEIS FRENTES / UM PROJETO</span>
        <div className="system-layout">
          <nav aria-label="Subsistemas">
            {institutionalContent.subsystems.map((s, i) => (
              <button
                key={s.name}
                aria-pressed={i === system}
                onClick={() => setSystem(i)}
              >
                <small>0{i + 1}</small>
                {s.name}
                <span>↗</span>
              </button>
            ))}
          </nav>
          <div className="system-description" aria-live="polite">
            <h2>{selected.name}</h2>
            <p>{selected.description}</p>
            <p>{selected.relationship}</p>
            <small>
              Responsabilidades institucionais. O destaque geométrico disponível no CAD
              cobre somente cubos e mangas identificados; não representa classificação
              completa.
            </small>
          </div>
        </div>
      </section>
      <section className="gallery pad">
        <div className="gallery-title">
          <span className="eyebrow">ACERVO VISUAL</span>
          <span>{String(photo + 1).padStart(2, "0")} / 05</span>
        </div>
        <figure>
          <img src={vehicleImages[photo].src} alt={vehicleImages[photo].alt} />
          <figcaption>{vehicleImages[photo].label} / Render oficial</figcaption>
        </figure>
        <div className="gallery-controls">
          <button onClick={() => setPhoto((photo + 4) % 5)} aria-label="Vista anterior">
            ←
          </button>
          {vehicleImages.map((v, i) => (
            <button key={v.label} onClick={() => setPhoto(i)} aria-pressed={i === photo}>
              {v.label}
            </button>
          ))}
          <button onClick={() => setPhoto((photo + 1) % 5)} aria-label="Próxima vista">
            →
          </button>
        </div>
      </section>
    </article>
  );
}
