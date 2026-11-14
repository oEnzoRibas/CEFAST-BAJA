import OrganizationMap from "../organization/OrganizationMap";
import { useSmoothScroll } from "../motion/useSmoothScroll";
export default function About() {
  useSmoothScroll();
  return (
    <article className="about-page">
      <section className="about-intro pad">
        <span className="eyebrow">CEFAST BAJA / A EQUIPE</span>
        <h1>
          ENGENHARIA
          <br />É UM ESPORTE
          <br />
          <em>COLETIVO.</em>
        </h1>
        <div className="about-statement">
          <span className="huge-index">06</span>
          <p>
            Frentes de Engenharia, conectadas às áreas de Gestão e Marketing. Uma equipe
            universitária do CEFET-MG dedicada ao desenvolvimento off-road.
          </p>
        </div>
      </section>
      <section className="pad org-section" id="organograma" aria-labelledby="org-title">
        <h2 id="org-title">Organograma da equipe.</h2>
        <OrganizationMap />
        <details className="source-note">
          <summary>Fontes e relações transversais</summary>
          <p>
            A árvore operacional segue O3. Gestão e Marketing são mostrados separadamente
            nessa fonte; O2 apresenta uma frente comum. As gerências aparecem como funções
            de apoio, conforme O1 e O4. As atribuições de Gestão e Marketing foram
            detalhadas dentro de suas respectivas frentes. Em Design e Ergonomia, as
            atribuições por nível resumem o escopo geral descrito em O1.
          </p>
          <p>
            Conselho Estratégico é consultivo. Professores oferecem orientação. Nomes e
            fotografias dos titulares ainda não constam das fontes recebidas.
          </p>
        </details>
      </section>
      <section className="pad history-panel" id="historia">
        <span className="eyebrow">MEMÓRIA DA EQUIPE</span>
        <h2>
          O QUE CONSTRUÍMOS
          <br />
          <em>CONTINUA.</em>
        </h2>
        <p>
          A trajetória e os resultados serão apresentados após a validação dos registros
          históricos. Não atribuímos temporadas ou conquistas a partir dos nomes dos
          arquivos.
        </p>
      </section>
    </article>
  );
}
