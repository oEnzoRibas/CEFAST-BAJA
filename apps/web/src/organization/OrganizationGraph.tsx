import {
  advisoryResponsibilities,
  frontAnchor,
  leadership,
  participation,
  sharedSupport,
  units,
} from "./structure";

export function OrganizationGraph() {
  return (
    <section className="org-graph" aria-labelledby="org-graph-title">
      <h3 id="org-graph-title">Mapa da estrutura</h3>
      <p className="org-graph-key">
        <span>Linha contínua · vínculo operacional</span>
        <span>Linha tracejada · orientação e apoio</span>
      </p>
      <div className="org-graph-command">
        <div className="org-graph-consultation" aria-label="Apoio à Capitania">
          {leadership.advice.map(({ id, label }) => (
            <span key={id}>{label}</span>
          ))}
        </div>
        <ol aria-label="Capitania">
          {leadership.command.map(({ label }) => (
            <li key={label}>{label}</li>
          ))}
        </ol>
      </div>
      <ul className="org-graph-fronts" aria-label="Oito frentes ligadas à Vice-Capitania">
        {units.flatMap(({ fronts }) =>
          fronts.map(({ name, support }) => {
            const anchor = frontAnchor(name);
            return (
              <li key={name} className="org-graph-front">
                <a
                  className="org-graph-front-name"
                  href={`#${anchor}`}
                  onClick={() => {
                    const details = document.getElementById(anchor)?.closest("details");
                    if (details) details.open = true;
                  }}
                >
                  {name}
                </a>
                <ol className="org-graph-roles" aria-label={`Níveis de ${name}`}>
                  {participation.map(({ name: role }) => (
                    <li key={role}>{role}</li>
                  ))}
                </ol>
                {support && (
                  <ul
                    className="org-graph-support"
                    aria-label={`Gerências de apoio a ${name}`}
                  >
                    {support.map(({ name }) => (
                      <li key={name}>{name}</li>
                    ))}
                  </ul>
                )}
              </li>
            );
          }),
        )}
      </ul>
      <div className="org-graph-notes">
        <div>
          <h4>Gerências transversais</h4>
          <ul className="org-graph-support">
            {sharedSupport.map(({ name }) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Assessorias com vínculo a confirmar</h4>
          <ul>
            {advisoryResponsibilities.map(({ name }) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
