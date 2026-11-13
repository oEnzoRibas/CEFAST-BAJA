import { institutionalContent } from "./content";
import { PageIntro } from "./PortalLayout";
import {
  organization,
  selection,
  sponsors,
  vehicleImages,
} from "./portalContent";

export function InstitutionalPage() {
  const hero = vehicleImages[4];
  const vehicle = vehicleImages[0];
  return (
    <>
      <section className="portal-hero" id="inicio">
        <div className="portal-width hero-layout">
          <div>
            <p className="kicker">CEFET-MG / Engenharia off-road</p>
            <h1>
              Engenharia
              <br />
              em movimento<span>.</span>
            </h1>
            <p>
              Conheça a CEFAST Baja, a equipe universitária que desenvolve um
              veículo para o desafio off-road.
            </p>
            <div className="portal-actions">
              <a className="action" href="/carros">
                Explore o veículo <span aria-hidden="true">↗</span>
              </a>
              <a className="quiet-link" href="/sobre">
                Conheça a equipe
              </a>
            </div>
          </div>
          <figure className="hero-render">
            <img
              src={hero.src}
              alt={hero.alt}
              width={hero.width}
              height={hero.height}
              fetchPriority="high"
            />
            <figcaption>Render do veículo CEFAST Baja</figcaption>
          </figure>
        </div>
      </section>
      <section className="portal-width portal-section feature-band" id="equipe">
        <figure>
          <img
            src={vehicle.src}
            alt={vehicle.alt}
            width={vehicle.width}
            height={vehicle.height}
            loading="lazy"
          />
        </figure>
        <div>
          <p className="kicker">Sobre a equipe</p>
          <h2>Engenharia, gestão e trabalho em equipe</h2>
          <p>
            Da estrutura à eletrônica, seis subsistemas de engenharia trabalham
            com as áreas de Gestão e Marketing no desenvolvimento do projeto.
          </p>
          <a className="quiet-link" href="/sobre">
            Veja como a equipe se organiza ↗
          </a>
        </div>
      </section>
      <section
        className="portal-width portal-section home-index"
        aria-label="Explore o portal"
      >
        <a id="historia" href="/sobre#historia">
          <strong>História</strong>
          <span>Conheça a equipe ↗</span>
        </a>
        <a id="veiculo" href="/carros">
          <strong>Veículo</strong>
          <span>Explore as vistas ↗</span>
        </a>
        <a id="subsistemas" href="/carros#subsistemas">
          <strong>Subsistemas</strong>
          <span>Entenda a engenharia ↗</span>
        </a>
        <a id="patrocinadores" href="/patrocinadores">
          <strong>Patrocinadores</strong>
          <span>Conheça as formas de parceria ↗</span>
        </a>
        <a id="conquistas" href="/blog?categoria=Competi%C3%A7%C3%B5es">
          <strong>Competições</strong>
          <span>Acompanhe as notícias ↗</span>
        </a>
      </section>
      {sponsors.length > 0 && (
        <section className="portal-width portal-section ruled-section">
          <h2>Patrocinadores</h2>
          <ul>
            {sponsors.slice(0, 4).map(({ name }) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          <a className="quiet-link" href="/patrocinadores">
            Veja todas as parcerias ↗
          </a>
        </section>
      )}
      {institutionalContent.achievements.length > 0 && (
        <section className="portal-width portal-section ruled-section">
          <h2>Resultados em competições</h2>
          <ul>
            {institutionalContent.achievements
              .slice(0, 3)
              .map(({ event, year, result }) => (
                <li key={event + year}>
                  {event} ({year}) · {result}
                </li>
              ))}
          </ul>
        </section>
      )}
      <section className="recruit-band">
        <div className="portal-width portal-section">
          <p className="kicker">Processo seletivo</p>
          <h2>Faça parte da CEFAST</h2>
          <p>
            {selection.status === "open"
              ? "Inscrições abertas. Consulte as orientações do edital."
              : "Veja como acompanhar as próximas seleções da equipe."}
          </p>
          <a className="action" href="/processo-seletivo">
            Ver processo seletivo ↗
          </a>
        </div>
      </section>
    </>
  );
}

export function AboutPage() {
  return (
    <>
      <PageIntro label="CEFAST Baja" title="Sobre nós">
        <p>
          Projeto universitário de engenharia off-road do CEFET-MG, com atuação
          técnica, administrativa e de comunicação.
        </p>
      </PageIntro>
      <section
        className="portal-width portal-section"
        aria-labelledby="organization-title"
      >
        <h2 id="organization-title">Como a equipe se organiza</h2>
        <p>
          A estrutura de áreas e funções segue as referências da equipe. Os
          vínculos de liderança ainda estão em validação.
        </p>
        <ul className="org-list">
          {organization.map((group) => (
            <li key={group.name}>
              <h3>{group.name}</h3>
              <p>{group.description}</p>
              {"units" in group && (
                <ul>
                  {group.units.map((unit) => (
                    <li key={unit}>{unit}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </section>
      <section
        className="portal-width portal-section ruled-section"
        id="historia"
      >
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
            Os marcos da trajetória serão incluídos após a revisão dos registros
            da equipe.
          </p>
        )}
      </section>
    </>
  );
}
