import { useRef, useState } from "react";
import { SectionHeading } from "../../components/SectionHeading";
import { institutionalContent as content, navigation } from "./content";
import { VehicleSketch } from "./VehicleSketch";

export function InstitutionalPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <header
        className="site-header"
        onKeyDown={(event) => {
          if (event.key === "Escape" && menuOpen) {
            setMenuOpen(false);
            menuButton.current?.focus();
          }
        }}
      >
        <a
          className="wordmark"
          href="#inicio"
          aria-label="CEFAST Baja — início"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-symbol" aria-hidden="true">
            C/
          </span>
          <span>
            CEFAST<small>BAJA TEAM</small>
          </span>
        </a>
        <button
          className="menu-toggle"
          ref={menuButton}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "Fechar" : "Menu"}{" "}
          <span aria-hidden="true">{menuOpen ? "×" : "+"}</span>
        </button>
        <nav
          id="main-navigation"
          aria-label="Navegação principal"
          className={menuOpen ? "navigation is-open" : "navigation"}
        >
          {navigation.map(([id, label]) => (
            <a
              href={`#${id}`}
              key={id}
              onClick={() => {
                setMenuOpen(false);
                document.getElementById(id)?.focus();
              }}
            >
              {label}
            </a>
          ))}
        </nav>
      </header>
      <main id="conteudo" tabIndex={-1}>
        <section
          id="inicio"
          className="hero section-shell"
          tabIndex={-1}
          aria-labelledby="hero-title"
        >
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" /> CEFAST / BAJA
            </p>
            <h1 id="hero-title">
              Engenharia
              <br />
              que encontra
              <br />
              <em>o terreno.</em>
            </h1>
            <p className="hero-description">
              Ideias, pessoas e um desafio em comum: transformar engenharia em
              movimento.
            </p>
            <div className="hero-actions">
              <a className="button" href="#veiculo">
                Explore o projeto <span aria-hidden="true">↗</span>
              </a>
              <a className="text-link" href="#equipe">
                Conheça a equipe <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <span className="vertical-note" aria-hidden="true">
              PROJETO · CONSTRUÇÃO · EVOLUÇÃO
            </span>
            <VehicleSketch />
            <div className="visual-footer">
              <span>DA IDEIA À PISTA</span>
              <span aria-hidden="true">01 — CEFAST</span>
            </div>
          </div>
          <p className="content-notice">{content.notice}</p>
        </section>
        <div className="principles-strip" aria-label="Temas do projeto">
          <span>ENGENHARIA</span>
          <span aria-hidden="true">+</span>
          <span>COLABORAÇÃO</span>
          <span aria-hidden="true">+</span>
          <span>COMPETIÇÃO</span>
        </div>
        <section
          id="equipe"
          className="section-shell split-section"
          tabIndex={-1}
        >
          <SectionHeading
            number="01"
            eyebrow="A equipe"
            title="Um projeto. Muitas perspectivas."
          />
          <div className="section-copy">
            <p className="lead">{content.about}</p>
            <p>
              A engenharia de um Baja é um trabalho de integração. Cada decisão
              conecta estrutura, movimento, controle e a experiência de quem
              pilota.
            </p>
            <p className="editorial-note">
              A apresentação oficial da equipe e de seus integrantes está em
              preparação.
            </p>
          </div>
        </section>
        <section
          id="historia"
          className="section-shell history-section"
          tabIndex={-1}
        >
          <SectionHeading
            number="02"
            eyebrow="Nossa história"
            title="Uma trajetória para compartilhar."
          />
          {content.history.length ? (
            <ol className="timeline">
              {content.history.map((item) => (
                <li key={item.year + item.title}>
                  <span>{item.year}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </li>
              ))}
            </ol>
          ) : (
            <div className="history-placeholder">
              <span className="archive-mark" aria-hidden="true">
                ARQUIVO
                <br />
                CEFAST
              </span>
              <div>
                <h3>Das primeiras ideias aos próximos desafios.</h3>
                <p>
                  Estamos organizando os registros da equipe. Datas, histórias e
                  imagens serão apresentados aqui após validação.
                </p>
                <span className="small-label">MEMÓRIA EM CONSTRUÇÃO</span>
              </div>
            </div>
          )}
        </section>
        <section id="veiculo" className="vehicle-section" tabIndex={-1}>
          <div className="section-shell split-section">
            <div>
              <SectionHeading
                number="03"
                eyebrow="O veículo"
                title="Cada sistema faz parte de algo maior."
              />
              <p>
                Estrutura, tração e controle se encontram em um projeto pensado
                para o desafio off-road.
              </p>
              <a className="text-link" href="#subsistemas">
                Conheça os subsistemas <span aria-hidden="true">↘</span>
              </a>
            </div>
            <div className="vehicle-note">
              <span className="small-label">APRESENTAÇÃO DO PROJETO</span>
              <h3>O detalhe importa.</h3>
              <p>
                Fotografias e informações técnicas do veículo serão publicadas
                após aprovação da equipe. A ilustração desta página é conceitual
                e não corresponde a uma ficha técnica.
              </p>
              <div className="technical-bars" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>
        </section>
        <section id="subsistemas" className="section-shell" tabIndex={-1}>
          <SectionHeading
            number="04"
            eyebrow="Por dentro da engenharia"
            title="Diferentes sistemas. Um conjunto."
          />
          <p className="section-intro">
            Uma introdução aos sistemas de um Baja. As soluções específicas da
            CEFAST serão detalhadas com informações aprovadas.
          </p>
          <div className="subsystem-grid">
            {content.subsystems.map((system, index) => (
              <article className="subsystem" key={system.name}>
                <span className="system-number">
                  /{String(index + 1).padStart(2, "0")}
                </span>
                <p className="small-label">{system.label}</p>
                <h3>{system.name}</h3>
                <p>{system.description}</p>
              </article>
            ))}
          </div>
        </section>
        <section
          id="patrocinadores"
          className="partners-section section-shell split-section"
          tabIndex={-1}
        >
          <SectionHeading
            number="05"
            eyebrow="Patrocinadores e parceiros"
            title="Construir também é conectar."
          />
          <div className="section-copy">
            <p className="lead">
              O espaço de quem ajuda a transformar um projeto em realidade.
            </p>
            {content.sponsors.length ? (
              <ul>
                {content.sponsors.map((sponsor) => (
                  <li key={sponsor.name}>
                    <a href={sponsor.url}>{sponsor.name}</a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="editorial-note">
                A relação oficial de patrocinadores e parceiros será adicionada
                após confirmação. Nenhuma marca está sendo representada nesta
                versão.
              </p>
            )}
            <a className="text-link" href="#contato">
              Informações de contato <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
        <section
          id="conquistas"
          className="section-shell achievements-section"
          tabIndex={-1}
        >
          <SectionHeading
            number="06"
            eyebrow="Conquistas e competições"
            title="O caminho também conta."
          />
          {content.achievements.length ? (
            <ul>
              {content.achievements.map((item) => (
                <li key={item.event + item.year}>
                  <h3>
                    {item.event} · {item.year}
                  </h3>
                  <p>{item.result}</p>
                </li>
              ))}
            </ul>
          ) : (
            <div className="results-placeholder">
              <span aria-hidden="true">↗</span>
              <div>
                <h3>Nosso registro de competições está em preparação.</h3>
                <p>
                  Participações, resultados e conquistas serão publicados com os
                  registros oficiais da equipe.
                </p>
              </div>
              <span className="small-label">EM BREVE</span>
            </div>
          )}
        </section>
        <section id="contato" className="contact-section" tabIndex={-1}>
          <div className="section-shell">
            <p className="eyebrow">07 / CONTATO</p>
            <h2>
              Vamos conectar
              <br />
              <em>ideias?</em>
            </h2>
            {content.contact ? (
              <div className="contact-links">
                <a className="button" href={`mailto:${content.contact.email}`}>
                  {content.contact.email} ↗
                </a>
                {content.contact.instagramUrl && (
                  <a href={content.contact.instagramUrl}>Instagram</a>
                )}
              </div>
            ) : (
              <p>
                Os canais oficiais de contato serão disponibilizados aqui após
                confirmação pela equipe.
              </p>
            )}
            <a className="text-link" href="#inicio">
              Voltar ao início <span aria-hidden="true">↑</span>
            </a>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <span className="footer-brand">
          CEFAST <span>BAJA</span>
        </span>
        <p>Engenharia em movimento.</p>
        <small>
          Versão institucional inicial · identidade visual provisória
        </small>
      </footer>
    </>
  );
}
