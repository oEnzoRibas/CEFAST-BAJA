import { useDeferredValue, useId, useState } from "react";
import { institutionalContent } from "./content";
import { organization } from "./portalContent";
import "./organization.css";

type Member = { name: string; role: string; unit: string; photo?: string };
const members: readonly Member[] = [];

const groups = organization.map((group) => ({
  ...group,
  units: "units" in group ? [...group.units] : [],
}));

const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

export function OrganizationExplorer() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState({
    group: "Engenharia",
    unit: "Engenharia",
  });
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    Engenharia: true,
  });
  const inputId = useId();
  const detailId = useId();
  const filter = normalize(useDeferredValue(query).trim());
  const visibleGroups = groups.filter((group) =>
    normalize(
      [
        group.name,
        ...group.units,
        ...members
          .filter(
            (m) =>
              group.name === m.unit ||
              group.units.some((unit) => unit === m.unit),
          )
          .map((m) => `${m.name} ${m.role}`),
      ].join(" "),
    ).includes(filter),
  );
  const group = groups.find((entry) => entry.name === selected.group);
  const subsystem = institutionalContent.subsystems.find(
    (entry) => normalize(entry.name) === normalize(selected.unit),
  );
  const profiles = members.filter((member) => member.unit === selected.unit);

  return (
    <div className="team-explorer">
      <div className="team-toolbar">
        <div>
          <label htmlFor={inputId}>Buscar no organograma</label>
          <input
            id={inputId}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Área, integrante ou função"
          />
        </div>
        <button
          type="button"
          onClick={() => {
            setQuery("");
            setSelected({ group: "Engenharia", unit: "Engenharia" });
            setExpanded({ Engenharia: true });
          }}
        >
          Restaurar visão
        </button>
      </div>
      <p className="team-context">Explore as áreas da equipe e suas funções. As conexões abaixo representam os agrupamentos documentados.</p>
      <div className="team-grid">
        <nav aria-label="Áreas e subsistemas" className="team-tree">
          {visibleGroups.length ? (
            <ul>
              {visibleGroups.map((entry) => {
                const open = expanded[entry.name] ?? false;
                return (
                  <li key={entry.name} className="team-branch">
                    <div className="team-branch-header">
                      <button
                        type="button"
                        aria-current={
                          selected.unit === entry.name ? "true" : undefined
                        }
                        aria-controls={detailId}
                        onClick={() =>
                          setSelected({ group: entry.name, unit: entry.name })
                        }
                      >
                        {entry.name}
                      </button>
                      {entry.units.length > 0 && (
                        <button
                          type="button"
                          className="team-expand"
                          aria-expanded={open || !!filter}
                          aria-label={
                            (open || filter ? "Recolher " : "Expandir ") +
                            entry.name
                          }
                          disabled={!!filter}
                          onClick={() =>
                            setExpanded({ ...expanded, [entry.name]: !open })
                          }
                        >
                          <span aria-hidden="true">
                            {open || filter ? "−" : "+"}
                          </span>
                        </button>
                      )}
                    </div>
                    {(open || !!filter) && entry.units.length > 0 && (
                      <ul>
                        {entry.units.map((unit) => (
                          <li key={unit}>
                            <button
                              type="button"
                              aria-current={
                                selected.unit === unit ? "true" : undefined
                              }
                              aria-controls={detailId}
                              onClick={() =>
                                setSelected({ group: entry.name, unit })
                              }
                            >
                              {unit}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          ) : (
            <p role="status">Nenhuma área corresponde à sua busca.</p>
          )}
        </nav>
        <div
          id={detailId}
          className="team-detail"
          aria-live="polite"
          aria-atomic="true"
        >
          <div key={selected.unit} className="team-detail-content">
            <p className="kicker">
              {selected.group === selected.unit
                ? "Estrutura da equipe"
                : selected.group}
            </p>
            <h3>{selected.unit}</h3>
            {subsystem ? (
              <>
                <p>{subsystem.description}</p>
                <p>{subsystem.relationship}</p>
              </>
            ) : selected.group === selected.unit ? (
              <p>{group?.description}</p>
            ) : (
              <p>
                Função vinculada a {selected.group} nas referências da equipe.
              </p>
            )}
            <div className="team-profiles">
              <h4>Integrantes</h4>
              {profiles.length ? (
                <ul>
                  {profiles.map(({ name, role, photo }) => (
                    <li key={name}>
                      {photo && (
                        <img
                          src={photo}
                          width="80"
                          height="80"
                          loading="lazy"
                          alt=""
                        />
                      )}
                      <strong>{name}</strong>
                      <span>{role}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>
                  Os perfis e retratos desta área ainda não foram
                  disponibilizados para o site.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
