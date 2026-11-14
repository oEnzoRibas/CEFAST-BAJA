import {
  advisoryResponsibilities,
  frontAnchor,
  leadership,
  participation,
  sharedSupport,
  units,
} from "./structure";
import type { Responsibility } from "./structure";
import { OrganizationGraph } from "./OrganizationGraph";

function Responsibilities({ items }: { items: Responsibility[] }) {
  return (
    <dl className="org-roles">
      {items.map(({ name, description }) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{description}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function OrganizationMap() {
  return (
    <div className="org-structure">
      <OrganizationGraph />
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
        <p className="org-composition">
          Cada frente reúne liderança, membros efetivos e trainees.
        </p>
        <div className="org-groups">
          {units.map(({ label, fronts }) => (
            <section key={label} className="org-group" aria-label={label}>
              <h4>{label}</h4>
              <ul>
                {fronts.map(({ name, description, roles, support }) => (
                  <li key={name}>
                    <details name="org-front">
                      <summary id={frontAnchor(name)}>{name}</summary>
                      <p>{description}</p>
                      <div className="org-front-support">
                        <h5>Atribuições na frente</h5>
                        <Responsibilities
                          items={[
                            { name: "Liderança", description: roles.lead },
                            { name: "Membros efetivos", description: roles.members },
                            { name: "Trainees", description: roles.trainees },
                          ]}
                        />
                      </div>
                      {support && (
                        <div className="org-front-support">
                          <h5>Gerências de apoio</h5>
                          <Responsibilities items={support} />
                        </div>
                      )}
                    </details>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
      <div className="org-extra">
        <section aria-labelledby="org-participation-title">
          <h3 id="org-participation-title">Como cada frente funciona</h3>
          <Responsibilities items={participation} />
        </section>
        <section aria-labelledby="org-support-title">
          <h3 id="org-support-title">Apoio à operação</h3>
          <p>
            A liderança ou um membro efetivo pode acumular uma gerência compatível com sua
            atuação. Cada gerência tem responsabilidades próprias de apoio.
          </p>
          <Responsibilities items={sharedSupport} />
        </section>
      </div>
      <details className="org-advisory-note source-note">
        <summary>Assessorias descritas na documentação</summary>
        <p>
          A legenda geral descreve quatro assessorias com atribuições que se cruzam com as
          gerências. A relação entre essas funções ainda precisa de confirmação.
        </p>
        <Responsibilities items={advisoryResponsibilities} />
      </details>
    </div>
  );
}
