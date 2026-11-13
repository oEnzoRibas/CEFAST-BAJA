import { Component, lazy, Suspense, useState } from "react";
import type { ReactNode } from "react";
import { institutionalContent } from "./content";
import { PageIntro } from "./PortalLayout";
import { vehicleImages } from "./portalContent";
import { SubsystemExplorer } from "./SubsystemExplorer";

const VehicleViewer = lazy(() => import("./VehicleViewer"));

class ViewerBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function VehicleGallery() {
  const [selected, setSelected] = useState(0);
  const image = vehicleImages[selected];
  return (
    <div className="vehicle-gallery">
      <div
        role="group"
        aria-label="Vistas do veículo"
        className="gallery-controls"
      >
        {vehicleImages.map((view, index) => (
          <button
            key={view.label}
            type="button"
            aria-controls="vehicle-render"
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
          >
            {view.label}
          </button>
        ))}
      </div>
      <figure id="vehicle-render">
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
        />
        <figcaption aria-live="polite">
          {image.label} · Render da equipe
        </figcaption>
      </figure>
    </div>
  );
}

function InteractiveVehicle() {
  const [open, setOpen] = useState(false);
  const fallback = (
    <p role="status">
      A visualização 3D está indisponível neste dispositivo. Use as vistas da
      galeria acima.
    </p>
  );
  return (
    <section
      className="portal-width portal-section ruled-section"
      aria-labelledby="viewer-heading"
    >
      <h2 id="viewer-heading">Explore um Baja em 3D</h2>
      <p>
        Modelo ilustrativo. Use o mouse, o toque ou os botões para mudar o ponto
        de vista.
      </p>
      {open ? (
        <>
          <button
            type="button"
            className="outline-action"
            onClick={() => setOpen(false)}
          >
            Fechar visualizador
          </button>
          <ViewerBoundary fallback={fallback}>
            <Suspense fallback={<p role="status">Carregando visualizador…</p>}>
              <VehicleViewer />
            </Suspense>
          </ViewerBoundary>
        </>
      ) : (
        <button type="button" className="action" onClick={() => setOpen(true)}>
          Abrir visualizador 3D
        </button>
      )}
    </section>
  );
}

export function VehiclePage() {
  return (
    <>
      <PageIntro label="Engenharia" title="O veículo">
        <p>
          Conheça o projeto pelas vistas e pelos subsistemas que compõem um
          Baja.
        </p>
      </PageIntro>
      <section
        className="portal-width portal-section gallery-section"
        aria-label="Galeria de renders"
      >
        <VehicleGallery />
      </section>
      <InteractiveVehicle />
      <section
        className="portal-width portal-section ruled-section"
        id="subsistemas"
      >
        <h2>Subsistemas de engenharia</h2>
        <p>Selecione um subsistema para ver sua função no conjunto.</p>
        <SubsystemExplorer />
      </section>
      {institutionalContent.achievements.length > 0 && (
        <section className="portal-width portal-section">
          <h2>Resultados</h2>
          <ul>
            {institutionalContent.achievements.map((item) => (
              <li key={item.event + item.year}>
                {item.event} ({item.year}) · {item.result}
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
