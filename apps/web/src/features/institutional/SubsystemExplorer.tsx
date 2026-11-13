import { useState } from "react";
import { institutionalContent } from "./content";
import { VehicleSketch } from "./VehicleSketch";

export function SubsystemExplorer() {
  const [selected, setSelected] = useState(0);
  const system = institutionalContent.subsystems[selected];

  return (
    <div className="subsystem-explorer">
      <div
        className="explorer-navigation"
        role="group"
        aria-label="Explorar subsistemas"
      >
        {institutionalContent.subsystems.map((item, index) => (
          <button
            type="button"
            key={item.name}
            aria-pressed={index === selected}
            aria-controls="subsystem-detail"
            onClick={() => setSelected(index)}
          >
            <span className="system-number">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span>{item.name}</span>
            <span aria-hidden="true">↗</span>
          </button>
        ))}
      </div>
      <div className="explorer-display">
        <VehicleSketch highlight={system.point} />
        <div
          id="subsystem-detail"
          className="subsystem-detail"
          aria-live="polite"
          aria-atomic="true"
        >
          <div>
            <p className="small-label">{system.label}</p>
            <h3>{system.name}</h3>
          </div>
          <div>
            <p>{system.description}</p>
            <p className="system-relationship">
              <span>NO CONJUNTO</span>
              {system.relationship}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
