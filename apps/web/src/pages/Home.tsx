import { EditorialImage } from "../design/EditorialImage";
import { AutomotiveReferences } from "../design/AutomotiveReferences";
import { WheelStudy } from "./WheelStudy";
import { useSmoothScroll } from "../motion/useSmoothScroll";
import { useRef } from "react";
import { sponsors, selection } from "../content/institution";
import { institutionalContent } from "../content/engineering";
import { useNarrative } from "../motion/useNarrative";
import { VehicleExperience } from "../scene/VehicleExperience";
export default function Home() {
  const root = useRef<HTMLElement>(null);
  useSmoothScroll();
  useNarrative(root);
  return (
    <article ref={root} className="home">
      <section className="revelation">
        <EditorialImage
          variant="rally"
          className="reveal-image"
          alt="Audi de rali levantando poeira em uma pista pedregosa"
          sizes="100vw"
          fetchPriority="high"
        />
        <div className="reveal-vignette" />
        <div className="issue-line">
          <span>PROJETO UNIVERSITÁRIO / CEFET-MG</span>
          <span>BAJA · ENGENHARIA OFF-ROAD</span>
        </div>
        <h1>
          <span>Engenharia</span> <em>fora do asfalto.</em>
        </h1>
        <div className="reveal-bottom">
          <a href="#terreno" className="round-link" aria-label="Explorar a máquina">
            ↓
          </a>
          <small>
            <a href="https://www.audifarialima.com.br/pub/galeria/noticia-au_1_240308_4256.jpg">
              Foto ilustrativa · Audi Faria Lima
            </a>
          </small>
        </div>
      </section>
      <section id="terreno" className="terrain-story" aria-labelledby="terrain-title">
        <figure className="terrain-frame">
          <EditorialImage
            variant="desert"
            className="terrain-image"
            alt="Terreno desértico com formações de arenito no Valley of the Gods"
            sizes="100vw"
            loading="lazy"
            width={1920}
            height={1131}
          />
          <figcaption>
            <a href="https://commons.wikimedia.org/wiki/File:Valley_of_the_Gods,_UT.JPG">
              Matthew Dillon · recorte
            </a>{" "}
            · <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>
          </figcaption>
        </figure>
        <div className="terrain-copy" data-reveal>
          <span className="eyebrow">Engenharia off-road</span>
          <h2 id="terrain-title">O terreno muda. A roda responde.</h2>
          <p>
            Em solo irregular, suspensão, direção e freio trabalham em conjunto para
            manter o controle do Baja.
          </p>
          <a className="text-link" href="#roda">
            Explore a roda ↓
          </a>
        </div>
      </section>
      <WheelStudy />
      <section className="product-study" id="maquina" aria-labelledby="model-title">
        <div className="product-heading pad" data-reveal>
          <span className="eyebrow">CEFAST Baja / ASSEMBLY_3 v3</span>
          <h2 id="model-title">O protótipo.</h2>
          <p className="product-hint">Arraste para girar. No teclado, use as setas.</p>
          <a className="text-link" href="/carros">
            Conheça os carros ↗
          </a>
        </div>
        <VehicleExperience />
      </section>
      <section className="field-section" id="pista">
        <EditorialImage
          variant="concept"
          alt="Conceito GAC Hyptec SSR Baja amarelo em uma pista de areia"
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
          <p>O desafio off-road conecta as decisões de engenharia.</p>
          <small>
            <a href="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhJ2VSUZoYPx8uFxWf11YCPFa1fFhXQcCYpC_EQAOc5Uvl0DkWEVDdokNgPbFHR7Nb3BZrrzJvb5394FG-LQVS_zIrEdq14sdGW7oOevJ31yDXhZk4cqROIqGTuTcLf27uF9fKNllePBbr-5euDcU_e13O8UvwYIo8Yqk4I_Y6u15yHVJ-vF3hyphenhyphenuAcWfAJm/s1024/gac_hyptec_ssr_baja_concept_.jpg">
              Imagem ilustrativa · GAC Hyptec SSR Baja Concept
            </a>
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
          <AutomotiveReferences />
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
      </section>
    </article>
  );
}
