import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  advisoryResponsibilities,
  frontAnchor,
  leadership,
  participation,
  sharedSupport,
  units,
} from "./structure";
import type { Responsibility } from "./structure";
gsap.registerPlugin(ScrollTrigger);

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
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current) return;
    const element: HTMLDivElement = root.current;
    const selected = document.getElementById(location.hash.slice(1))?.closest("details");
    if (selected && element.contains(selected)) selected.open = true;

    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const reduce = () =>
      motion.matches || document.documentElement.dataset.motion === "reduce";
    let context: gsap.Context | undefined;
    function sync() {
      context?.revert();
      context = undefined;
      if (reduce()) return;
      context = gsap.context(() => {
        for (const node of element.querySelectorAll("[data-org-reveal]")) {
          gsap.from(node, {
            y: 15,
            opacity: 0.72,
            duration: 0.46,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: node, start: "top 94%", once: true },
          });
        }
      }, element);
    }
    function animateDetails(event: Event) {
      const details = event.target;
      if (!(details instanceof HTMLDetailsElement) || !details.open) return;
      const content = details.querySelector(".org-detail-content");
      if (!content) return;
      context?.add(() => {
        gsap.fromTo(
          content,
          { opacity: 0.7, y: 6 },
          {
            opacity: 1,
            y: 0,
            duration: 0.24,
            ease: "power2.out",
            overwrite: "auto",
            clearProps: "opacity,transform",
          },
        );
      });
    }
    sync();
    element.addEventListener("toggle", animateDetails, true);
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-motion"],
    });
    motion.addEventListener("change", sync);
    return () => {
      context?.revert();
      observer.disconnect();
      element.removeEventListener("toggle", animateDetails, true);
      motion.removeEventListener("change", sync);
    };
  }, []);

  return (
    <div className="org-structure" ref={root}>
      <ol className="org-command" aria-label="Capitania" data-org-reveal>
        {leadership.command.map(({ label, description }) => (
          <li key={label}>
            <h3>{label}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>
      {leadership.advice.map(({ label, description, id }) => (
        <div key={id} className={`org-advice org-advice--${id}`} data-org-reveal>
          <span className="eyebrow">Apoio consultivo</span>
          <h3>{label}</h3>
          <p>{description}</p>
        </div>
      ))}
      <div className="org-branches" aria-labelledby="org-graph-title">
        <h3 id="org-graph-title" data-org-reveal>
          Frentes ligadas à Vice-Capitania
        </h3>
        <p className="org-composition">
          Cada frente reúne liderança, membros efetivos e trainees.
        </p>
        <div className="org-groups">
          {units.map(({ label, fronts }) => (
            <section key={label} className="org-group" aria-label={label}>
              <h4>{label}</h4>
              <ul>
                {fronts.map(({ name, description, roles, support }) => (
                  <li key={name} data-org-reveal>
                    <details name="org-front">
                      <summary id={frontAnchor(name)}>{name}</summary>
                      <div className="org-detail-content">
                        <p>{description}</p>
                        <div className="org-front-support org-front-roles">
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
                      </div>
                    </details>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
      <div className="org-extra">
        <section aria-labelledby="org-participation-title" data-org-reveal>
          <h3 id="org-participation-title">Como cada frente funciona</h3>
          <Responsibilities items={participation} />
        </section>
        <section aria-labelledby="org-support-title" data-org-reveal>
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
