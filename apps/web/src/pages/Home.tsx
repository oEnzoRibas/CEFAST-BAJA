import { EditorialImage } from "../design/EditorialImage";
import { WheelStudy } from "./WheelStudy";
import { useSmoothScroll } from "../motion/useSmoothScroll";
import { useRef } from "react";
import { sponsors, selection, articles } from "../content/institution";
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
          variant="hero-ufv"
          className="reveal-image"
          alt="Protótipo elétrico da UFVbaja Pererecas em uma pista de terra"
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
            <a href="https://www2.dti.ufv.br/noticias/scripts/exibeNoticiaMulti.php?codNot=41377">
              UFVbaja Pererecas · Foto publicada pela UFV
            </a>
          </small>
        </div>
      </section>
      <section id="terreno" className="terrain-story" aria-labelledby="terrain-title">
        <figure className="terrain-frame">
          <EditorialImage
            variant="terrain-sae"
            className="terrain-image"
            alt="Baja atravessando uma vala de terra na competição Baja SAE BRASIL Etapa Sul"
            sizes="100vw"
            loading="lazy"
            width={1024}
            height={924}
          />
          <figcaption>
            <a href="https://saebrasil.org.br/eventos/baja-sul/">
              Baja SAE BRASIL · Etapa Sul
            </a>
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
        </div>
        <VehicleExperience />
        <div className="product-footer pad">
          <a className="text-link" href="/carros">
            Conheça os carros ↗
          </a>
        </div>
      </section>
      <section className="field-section" id="pista">
        <EditorialImage
          variant="field-univates"
          alt="Baja Univates Team visto de trás, com pneus cobertos de lama"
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
            <a href="https://www.univates.br/noticia/34491-baja-univates-team-participa-da-20a-competicao-baja-sae-brasil-etapa-sul-2023">
              Baja Univates Team · Foto publicada pela Univates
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
