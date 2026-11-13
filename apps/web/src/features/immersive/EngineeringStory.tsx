import { lazy, Suspense, useRef, useState } from "react";
import { vehicleImages } from "../institutional/portalContent";
import { approvedModel, prototype } from "./modelManifest";
import { useChapterMotion } from "./useChapterMotion";
import "./engineeringStory.css";

const CadStage = lazy(() => import("./CadStage"));

export function EngineeringStory() {
  const [cadReady, setCadReady] = useState(false);
  const root = useRef<HTMLElement>(null);
  const renderFrameRef = useRef<(() => void) | null>(null);
  const progress = useChapterMotion(root, renderFrameRef);
  const model = approvedModel(prototype, window.location.origin);
  const panorama = vehicleImages[4];

  return (
    <section
      className="engineering-story"
      ref={root}
      id="inicio"
      aria-label="Explore o projeto Baja"
      data-cinematic="true"
    >
      <div className="story-stage">
        {!cadReady && <div className="story-render">
          <img
            src={panorama.src}
            alt={panorama.alt}
            width={panorama.width}
            height={panorama.height}
            fetchPriority="high"
          />
        </div>}
        {model && (
          <Suspense
            fallback={
              <p className="story-loading" role="status">
                Carregando visualização 3D…
              </p>
            }
          >
            <CadStage
              model={model}
              onReady={setCadReady}
              progress={progress}
              renderFrameRef={renderFrameRef}
            />
          </Suspense>
        )}
        {!cadReady && <div className="story-shade" aria-hidden="true" />}
        <div className="studio-wordmark" aria-hidden="true">CEFAST</div>
        <div className="story-progress" aria-hidden="true" />
        <p className="story-source">
          {model
            ? "Montagem CEFAST Baja · derivado do CAD"
            : "Render da equipe · modelo 3D aguardando aprovação"}
        </p>
      </div>
      <div className="story-chapters portal-width">
        <section className="story-chapter" aria-labelledby="machine-title">
          <div className="story-copy">
            <p className="story-kicker">CEFAST BAJA / ENGINEERED TO CONQUER</p>
            <h1 className="story-title" id="machine-title">
              Feito para <em>superar.</em>
            </h1>
            <p>
              Engenharia que sai do papel. E encontra seu terreno.
            </p>
            <a className="action" href="#engenharia">
              Explore o projeto <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>
        <section
          className="story-chapter"
          id="engenharia"
          aria-labelledby="engineering-title"
        >
          <div className="story-copy">
            <p className="story-kicker">01 / Dentro da engenharia</p>
            <h2 id="engineering-title">Cada detalhe.<br /><em>Um propósito.</em></h2>
            <p>
              Do chassi à transmissão, cada conjunto precisa funcionar com os
              demais. As vistas do veículo mostram como estrutura, suspensão e
              cockpit ocupam o mesmo espaço.
            </p>
            <a className="quiet-link" href="/carros">
              Ver a galeria do veículo ↗
            </a>
          </div>
        </section>
        <section className="story-chapter" aria-labelledby="systems-title">
          <div className="story-copy">
            <p className="story-kicker">02 / Sistemas conectados</p>
            <h2 id="systems-title">Nada trabalha<br /><em>sozinho.</em></h2>
            <p>
              Freio, Powertrain, Eletrônica, Suspensão e Direção, Cálculo
              Estrutural e Design e Ergonomia integram a Engenharia da CEFAST.
            </p>
            <a className="quiet-link" href="/carros#subsistemas">
              Conheça os subsistemas ↗
            </a>
          </div>
        </section>
      </div>
    </section>
  );
}
