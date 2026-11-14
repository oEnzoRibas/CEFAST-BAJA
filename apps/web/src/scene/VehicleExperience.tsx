import { lazy, Suspense, useMemo, useRef, useState } from "react";
import { approvedModel, prototype } from "./modelManifest";
import { vehicleImages } from "../content/institution";
import type { RefObject } from "react";
const Renderer = lazy(() => import("./CadRenderer"));
export function VehicleExperience({
  interactive = false,
  progress,
  draw,
}: {
  interactive?: boolean;
  progress: RefObject<number>;
  draw: RefObject<(() => void) | null>;
}) {
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);
  const [detail, setDetail] = useState(false);
  const [technical, setTechnical] = useState(false);
  const [orbiting, setOrbiting] = useState(false);
  const [separated, setSeparated] = useState(false);
  const [isolated, setIsolated] = useState(false);
  const [translucent, setTranslucent] = useState(false);
  const [selected, setSelected] = useState(false);
  const actions = useRef<{
    select: (id: string | null) => void;
    technical: (value: boolean) => void;
    translucent: (value: boolean) => void;
    isolate: (value: boolean) => void;
    separate: (value: boolean) => void;
    orbit: (value: boolean) => void;
  } | null>(null);
  const model = useMemo(
    () =>
      approvedModel(
        prototype.status === "approved" && detail && prototype.detailUrl
          ? { ...prototype, url: prototype.detailUrl }
          : prototype,
        location.origin,
      ),
    [detail],
  );
  const canLoadDetail = prototype.status === "approved" && Boolean(prototype.detailUrl);
  function resetControls() {
    setReady(false);
    setTechnical(false);
    setSelected(false);
    setIsolated(false);
    setSeparated(false);
    setOrbiting(false);
    setTranslucent(false);
  }
  return (
    <div className="vehicle-experience">
      {!ready && (
        <img
          className="vehicle-poster"
          src={vehicleImages[0].src}
          alt={vehicleImages[0].alt}
          width="1440"
          height="810"
        />
      )}
      {active && model && (
        <Suspense fallback={<p className="scene-status">Carregando visualizador…</p>}>
          <Renderer
            key={model.url}
            model={model}
            interactive={interactive}
            onReady={setReady}
            progress={progress}
            renderFrameRef={draw}
            actionsRef={actions}
          />
        </Suspense>
      )}
      <div className="scene-toolbar">
        <span>{ready ? "CAD OFICIAL / ASSEMBLY_3 v3" : "RENDER OFICIAL / CEFAST"}</span>
        {!model && <span>Modelo técnico indisponível</span>}
        {model && (
          <button
            onClick={() => {
              setActive(!active);
              setDetail(false);
              resetControls();
            }}
          >
            {active ? "Fechar 3D" : "Explorar CAD 3D ↗"}
          </button>
        )}
        <a className="scene-terrain" href={interactive ? "/#pista" : "#pista"}>
          Terreno ↗
        </a>
        {ready && (
          <details className="scene-inspector">
            <summary>Inspeção técnica</summary>
            <div className="scene-inspector-panel">
              <p>Montagem ASSEMBLY_3 v3</p>
              {separated && (
                <p role="status">
                  Vista explodida parcial de cubos e mangas. Deslocamento visual para
                  inspeção.
                </p>
              )}
              {selected && (
                <p className="scene-inspector-note" role="status">
                  Seleção parcial de Suspensão e Direção. Peças identificadas no CAD;
                  demais associações em revisão.
                </p>
              )}
              <div className="scene-inspector-actions">
                {!interactive && (
                  <button
                    aria-pressed={orbiting}
                    onClick={() => {
                      setOrbiting(!orbiting);
                      actions.current?.orbit(!orbiting);
                    }}
                  >
                    {orbiting ? "Voltar ao scroll" : "Girar o protótipo"}
                  </button>
                )}
                <button
                  aria-pressed={separated}
                  onClick={() => {
                    setSeparated(!separated);
                    actions.current?.separate(!separated);
                  }}
                >
                  Vista explodida parcial
                </button>
                <button
                  aria-pressed={technical}
                  onClick={() => {
                    setTechnical(!technical);
                    actions.current?.technical(!technical);
                  }}
                >
                  Malha técnica
                </button>
                <button
                  aria-pressed={selected}
                  onClick={() => {
                    setSelected(!selected);
                    if (selected && isolated) {
                      setIsolated(false);
                      actions.current?.isolate(false);
                    }
                    actions.current?.select(selected ? null : "suspension-steering");
                  }}
                >
                  Cubos e mangas
                </button>
                <button
                  aria-pressed={isolated}
                  onClick={() => {
                    if (!isolated && !selected) {
                      setSelected(true);
                      actions.current?.select("suspension-steering");
                    }
                    setIsolated(!isolated);
                    actions.current?.isolate(!isolated);
                  }}
                >
                  Isolar seleção
                </button>
                {interactive && (
                  <button
                    aria-pressed={translucent}
                    onClick={() => {
                      setTranslucent(!translucent);
                      actions.current?.translucent(!translucent);
                    }}
                  >
                    Transparência
                  </button>
                )}
                {interactive && canLoadDetail && (
                  <button
                    onClick={() => {
                      resetControls();
                      setDetail(!detail);
                    }}
                  >
                    {detail ? "Usar modelo leve" : "Carregar detalhe completo"}
                  </button>
                )}
              </div>
            </div>
          </details>
        )}
      </div>
    </div>
  );
}
