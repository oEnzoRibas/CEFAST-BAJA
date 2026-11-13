import { useRef } from "react";
import { useHomeMotion } from "../immersive/useHomeMotion";
import { OrganizationExplorer } from "./OrganizationExplorer";
import { EngineeringStory } from "../immersive/EngineeringStory";
import { institutionalContent } from "./content";
import { PageIntro } from "./PortalLayout";
import { selection, sponsors, vehicleImages } from "./portalContent";

export function InstitutionalPage() {
  const home = useRef<HTMLDivElement>(null);
  useHomeMotion(home);
  const terrain = vehicleImages[4];
  return (
    <div className="cinematic-home" ref={home}>
      <EngineeringStory />
      <section className="terrain-chapter" id="terreno" aria-labelledby="terrain-title">
        <figure>
          <img
            src={terrain.src}
            alt={terrain.alt}
            width={terrain.width}
            height={terrain.height}
            loading="lazy"
          />
          <figcaption>VISÃO OFF-ROAD / RENDER OFICIAL DA EQUIPE</figcaption>
        </figure>
        <div className="terrain-copy">
          <p className="story-kicker">03 / Fora do papel</p>
          <h2 id="terrain-title">
            O projeto encontra
            <br />
            <em>o terreno.</em>
          </h2>
          <p>
            Da integração dos sistemas ao desafio off-road. Explore o protótipo pelas
            vistas produzidas pela equipe.
          </p>
          <a href="/carros" className="cinema-link">
            Entre no showroom <span>↗</span>
          </a>
        </div>
      </section>
      <section className="team-chapter portal-width" id="equipe">
        <div className="chapter-caption">
          <span>04 / A força por trás</span>
          <span>CEFET-MG · CEFAST BAJA</span>
        </div>
        <h2>
          Uma máquina.
          <br />
          <em>Muitas mentes.</em>
        </h2>
        <div className="team-editorial">
          <p>
            Engenharia, gestão e comunicação. Áreas que se conectam para transformar
            conhecimento em um projeto off-road.
          </p>
          <a className="cinema-link" href="/sobre">
            Conheça a equipe <span>↗</span>
          </a>
        </div>
        <div className="discipline-strip" aria-label="Subsistemas de engenharia">
          {institutionalContent.subsystems.map((system, i) => (
            <a href="/sobre" key={system.name}>
              <small>0{i + 1}</small>
              <span>{system.name}</span>
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </section>
      <section className="next-chapter portal-width" aria-label="Continue a experiência">
        <p className="story-kicker">05 / Faça parte do próximo capítulo</p>
        <a href="/patrocinadores">
          <span>Parcerias</span>
          <strong>Construa com a gente.</strong>
          <span aria-hidden="true">↗</span>
        </a>
        <a href="/processo-seletivo">
          <span>Processo seletivo</span>
          <strong>Seu lugar na equipe.</strong>
          <span aria-hidden="true">↗</span>
        </a>
        <a href="/apoie">
          <span>Apoie a CEFAST</span>
          <strong>Impulsione o projeto.</strong>
          <span aria-hidden="true">↗</span>
        </a>
        <p className="selection-status">
          {selection.status === "open"
            ? "Inscrições abertas. Consulte o edital."
            : "Acompanhe as próximas seleções na página do processo seletivo."}
        </p>
        <a className="cinema-link" href="/blog">
          Bastidores e notícias <span>↗</span>
        </a>
      </section>
      {sponsors.length > 0 && (
        <section className="portal-width portal-section">
          <h2>Quem constrói conosco</h2>
          <ul>
            {sponsors.map((sponsor) => (
              <li key={sponsor.name}>{sponsor.name}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

export function AboutPage() {
  return (
    <>
      <PageIntro label="CEFAST Baja" title="Sobre nós">
        <p>
          Projeto universitário de engenharia off-road do CEFET-MG, com atuação técnica,
          administrativa e de comunicação.
        </p>
      </PageIntro>
      <section
        className="portal-width portal-section"
        aria-labelledby="organization-title"
      >
        <h2 id="organization-title">Como a equipe se organiza</h2>
        <p>
          A estrutura de áreas e funções segue as referências da equipe. Os vínculos de
          liderança ainda estão em validação.
        </p>
        <OrganizationExplorer />
      </section>
      <section className="portal-width portal-section ruled-section" id="historia">
        <h2>História</h2>
        {institutionalContent.history.length ? (
          <ol className="timeline">
            {institutionalContent.history.map((item) => (
              <li key={item.year + item.title}>
                <time>{item.year}</time>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ol>
        ) : (
          <p>
            Os marcos da trajetória serão incluídos após a revisão dos registros da
            equipe.
          </p>
        )}
      </section>
    </>
  );
}
