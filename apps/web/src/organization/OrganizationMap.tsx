import { leadership, units } from "./structure";

export default function OrganizationMap() {
  return (
    <div className="org-structure">
      <ol className="org-command" aria-label="Capitania">
        {leadership.command.map(({ label, description }) => (
          <li key={label}>
            <h3>{label}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>
      {leadership.advice.map(({ label, description, id }) => (
        <div key={id} className={`org-advice org-advice--${id}`}>
          <span className="eyebrow">Apoio consultivo</span>
          <h3>{label}</h3>
          <p>{description}</p>
        </div>
      ))}
      <div className="org-branches" aria-labelledby="org-branches-title">
        <h3 id="org-branches-title">Frentes ligadas à Vice-Capitania</h3>
        <div className="org-groups">
          {units.map(({ label, fronts }) => (
            <section key={label} className="org-group" aria-label={label}>
              <h4>{label}</h4>
              <ul>
                {fronts.map(({ name, description }) => (
                  <li key={name}>
                    <details name="org-front">
                      <summary>{name}</summary>
                      <p>
                        {description} Cada frente reúne liderança, membros e trainees.
                      </p>
                    </details>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
