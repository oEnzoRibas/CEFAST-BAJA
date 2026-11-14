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
  const [technical, setTechnical] = useState(false);
  const [isolated, setIsolated] = useState(false);
  const [translucent, setTranslucent] = useState(false);
  const [selected, setSelected] = useState(false);
  const actions = useRef<{
    select: (id: string | null) => void;
    technical: (value: boolean) => void;
    translucent: (value: boolean) => void;
    isolate: (value: boolean) => void;
  } | null>(null);
  const model = useMemo(() => approvedModel(prototype, location.origin), []);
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
              setReady(false);
              setTechnical(false);
              setSelected(false);
              setIsolated(false);
              setTranslucent(false);
            }}
          >
            {active ? "Fechar 3D" : "Explorar CAD 3D ↗"}
          </button>
        )}
        {ready && (
          <>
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
                actions.current?.select(selected ? null : "suspension-steering");
              }}
            >
              Cubos e mangas
            </button>
            <button
              aria-pressed={isolated}
              onClick={() => {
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
          </>
        )}
      </div>
      {selected && (
        <p className="mapping-note" role="status">
          Seleção parcial de Suspensão e Direção. Peças identificadas no CAD; demais
          associações em revisão.
        </p>
      )}
    </div>
  );
}
