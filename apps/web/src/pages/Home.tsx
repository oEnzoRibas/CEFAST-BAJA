import { EditorialImage } from "../design/EditorialImage";
import { WheelStudy } from "./WheelStudy";
import { useSmoothScroll } from "../motion/useSmoothScroll";
import { useRef } from "react";
import { vehicleImages, sponsors, selection, articles } from "../content/institution";
import { institutionalContent } from "../content/engineering";
import { useNarrative } from "../motion/useNarrative";
import { VehicleExperience } from "../scene/VehicleExperience";
export default function Home() {
  const root = useRef<HTMLElement>(null),
    journey = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const draw = useRef<(() => void) | null>(null);
  useSmoothScroll();
  useNarrative(root);
  useNarrative(journey, progress, draw);
  return (
    <article ref={root} className="home">
      <section className="revelation">
        <EditorialImage
          variant="road"
          className="reveal-image"
          alt="Estrada de terra entre campos"
          sizes="100vw"
          fetchPriority="high"
        />
        <div className="reveal-product">
          <EditorialImage
            variant="baja"
            alt={vehicleImages[4].alt}
            fallback={vehicleImages[4].src}
            sizes="(max-width: 650px) 94vw, 53vw"
          />
          <span>Protótipo CEFAST / render da equipe</span>
        </div>
        <div className="reveal-vignette" />
        <div className="issue-line">
          <span>PROJETO UNIVERSITÁRIO / CEFET-MG</span>
          <span>BAJA · ENGENHARIA OFF-ROAD</span>
        </div>
        <h1>
          <span>ENGINEERED</span>
          <span>FOR THE</span>
          <em>EXTREME.</em>
        </h1>
        <div className="reveal-bottom">
          <p>
            Conhecimento no projeto.
            <br />
            Engenharia além do asfalto.
          </p>
          <a href="#roda" className="round-link" aria-label="Explorar a máquina">
            ↓
          </a>
          <small>
            Foto de contexto:{" "}
            <a href="https://commons.wikimedia.org/wiki/File:Dirt_road_in_countryside.jpg">
              ian munroe
            </a>{" "}
            · <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>
            <br />
            Recorte e tratamento de cor
          </small>
        </div>
      </section>
      <WheelStudy />
      <section className="machine-journey" id="maquina" ref={journey}>
        <div className="machine-sticky">
          <div className="section-code">01—03 / ANATOMIA DO PROJETO</div>
          <VehicleExperience progress={progress} draw={draw} />
          <div className="journey-track" />
        </div>
        <div className="machine-chapters">
          <section>
            <span className="eyebrow">01 / Revelação</span>
            <h2>
              UMA MÁQUINA.
              <br />
              <em>
                NENHUM DETALHE
                <br />
                POR ACASO.
              </em>
            </h2>
            <p>
              Estrutura, piloto e terreno. Um projeto construído na integração entre
              sistemas.
            </p>
          </section>
          <section>
            <span className="eyebrow">02 / Exploração</span>
            <h2>
              MUDE O<br />
              <em>PONTO DE VISTA.</em>
            </h2>
            <p>
              Ative o CAD para acompanhar a montagem por diferentes enquadramentos
              conforme a página avança.
            </p>
            <a className="text-link" href="/carros">
              Abrir laboratório do veículo ↗
            </a>
          </section>
          <section>
            <span className="eyebrow">03 / Engenharia</span>
            <h2>
              O TODO
              <br />
              <em>DEPENDE DAS PARTES.</em>
            </h2>
            <p>
              Do chassi à interação com o piloto, explore as frentes de desenvolvimento.
            </p>
            <a className="text-link" href="/carros#sistemas">
              Conheça os subsistemas ↗
            </a>
          </section>
        </div>
      </section>
      <section className="field-section" id="pista">
        <EditorialImage
          variant="field"
          alt={vehicleImages[3].alt}
          fallback={vehicleImages[3].src}
          loading="lazy"
          sizes="100vw"
        />
        <div data-reveal>
          <span className="eyebrow">04 / Da oficina à pista</span>
          <h2>
            PROJETAR.
            <br />
            INTEGRAR.
            <br />
            <em>COLOCAR À PROVA.</em>
          </h2>
          <p>
            O desafio off-road conecta as decisões de engenharia. Conheça as vistas
            oficiais do projeto.
          </p>
          <small>
            Render oficial. Registros fotográficos de oficina e competição ainda não
            disponibilizados.
          </small>
        </div>
      </section>
      <section className="people-section pad">
        <span className="eyebrow">05 / A equipe</span>
        <h2 data-reveal>
          ANTES DA
          <br />
          MÁQUINA,
          <br />
          <em>AS PESSOAS.</em>
        </h2>
        <div className="people-bottom">
          <p>
            Seis frentes técnicas, gestão e comunicação. A organização que transforma
            ideias em desenvolvimento.
          </p>
          <a className="block-link" href="/sobre#organograma">
            Explore a estrutura da equipe <span>↗</span>
          </a>
        </div>
        <div className="ticker">
          {institutionalContent.subsystems.map((s) => (
            <span key={s.name}>{s.name} / </span>
          ))}
        </div>
      </section>
      <section className="archive-section pad">
        <span className="eyebrow">06 / Evolução</span>
        <div className="split-title">
          <h2>
            UM PROJETO
            <br />
            <em>EM CONSTRUÇÃO.</em>
          </h2>
          <p>
            {institutionalContent.history.length
              ? "Explore a trajetória da equipe."
              : "A linha do tempo será publicada a partir dos registros verificados da equipe. Conheça o acervo visual disponível."}
            <a className="text-link" href="/carros">
              Acervo do veículo ↗
            </a>
          </p>
        </div>
      </section>
      <section className="partners-section pad">
        <span className="eyebrow">07 / Parceiros</span>
        <h2>
          NINGUÉM VAI
          <br />
          <em>LONGE SOZINHO.</em>
        </h2>
        {sponsors.length ? (
          <p>{sponsors.map((s) => s.name).join(" · ")}</p>
        ) : (
          <p>Espaço reservado às parcerias oficialmente confirmadas.</p>
        )}
        <a className="text-link" href="/patrocinadores">
          Parcerias com a CEFAST ↗
        </a>
      </section>
      <section className="next-section pad">
        <span className="eyebrow">08 / Próxima geração</span>
        <h2>
          QUAL É O<br />
          <em>
            SEU PRÓXIMO
            <br />
            DESAFIO?
          </em>
        </h2>
        <div className="next-links">
          <a href="/processo-seletivo">
            Faça parte <span>↗</span>
          </a>
          <a href="/carros">
            Conheça o carro <span>↗</span>
          </a>
          <a href="/apoie">
            Apoie o projeto <span>↗</span>
          </a>
        </div>
        <p>
          {selection.status === "open"
            ? "Consulte o edital da seleção aberta."
            : "Próximas seleções serão divulgadas nos canais oficiais."}
        </p>
        <a className="text-link" href="/blog">
          Diário da equipe{articles.length ? ` / ${articles.length} publicações` : ""} ↗
        </a>
      </section>
    </article>
  );
}
