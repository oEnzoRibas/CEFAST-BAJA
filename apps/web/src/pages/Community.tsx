import { EditorialImage } from "../design/EditorialImage";
import {
  officialContact,
  selection,
  sponsors,
  support,
  vehicleImages,
} from "../content/institution";
export default function Community({ path }: { path: string }) {
  if (path === "/patrocinadores")
    return (
      <article className="partner-page">
        <section className="pad partner-manifest">
          <span className="eyebrow">PARCERIAS / CEFAST BAJA</span>
          <h1>
            A ENGENHARIA
            <br />
            AVANÇA COM
            <br />
            <em>CONEXÕES.</em>
          </h1>
          <div className="partner-rule" />
          <p>
            Conhecimento, materiais e colaboração aproximam o desenvolvimento
            universitário dos desafios da engenharia.
          </p>
          <a className="block-link" href="/apoie">
            Faça parte dessa construção ↗
          </a>
        </section>
        <section className="pad confirmed">
          <span className="eyebrow">QUEM CONSTRÓI CONOSCO</span>
          {sponsors.length ? (
            sponsors.map((s) => (
              <a key={s.name} href={s.url}>
                <img src={s.logo} alt={s.name} />
              </a>
            ))
          ) : (
            <p>
              As marcas dos parceiros serão apresentadas após confirmação oficial. Não há
              cotas ou patrocinadores fictícios neste espaço.
            </p>
          )}
          {officialContact.commercialEmail && (
            <a href={`mailto:${officialContact.commercialEmail}`}>
              Contato de parcerias ↗
            </a>
          )}
        </section>
      </article>
    );
  if (path === "/processo-seletivo")
    return (
      <article className="recruit-page">
        <section className="recruit-cover">
          <EditorialImage
            variant="side"
            alt={vehicleImages[2].alt}
            fallback={vehicleImages[2].src}
            sizes="100vw"
            loading="lazy"
          />
          <div className="pad">
            <span className="eyebrow">PRÓXIMA GERAÇÃO / CEFAST</span>
            <h1>
              SEU PRÓXIMO
              <br />
              DESAFIO NÃO
              <br />
              <em>CABE NA SALA.</em>
            </h1>
          </div>
        </section>
        <section className="pad recruit-status">
          <span className="eyebrow">PROCESSO SELETIVO</span>
          <h2>
            {selection.status === "open"
              ? "INSCRIÇÕES ABERTAS."
              : "PREPARE-SE PARA O PRÓXIMO CICLO."}
          </h2>
          {selection.status === "open" ? (
            <>
              <p>Prazo: {selection.deadline}</p>
              <a className="block-link" href={selection.noticeUrl}>
                Ler edital ↗
              </a>
              {selection.applicationUrl && (
                <a href={selection.applicationUrl}>Inscrever-se ↗</a>
              )}
            </>
          ) : (
            <p>
              Não há edital aberto publicado neste portal. Datas, critérios e etapas serão
              divulgados após confirmação da equipe.
            </p>
          )}
          <div className="recruit-path">
            <div>
              <b>01</b>
              <h3>Conheça as frentes</h3>
              <p>Explore as áreas de Engenharia, Gestão e Marketing.</p>
            </div>
            <div>
              <b>02</b>
              <h3>Acompanhe o edital</h3>
              <p>Consulte os requisitos e o calendário oficial quando publicados.</p>
            </div>
            <div>
              <b>03</b>
              <h3>Encontre sua contribuição</h3>
              <p>Entenda as funções que conectam a equipe.</p>
            </div>
          </div>
          <a className="text-link" href="/sobre#organograma">
            Explore as funções ↗
          </a>
        </section>
      </article>
    );
  return (
    <article className="support-page">
      <section className="pad support-cover">
        <span className="eyebrow">APOIE A CEFAST</span>
        <h1>
          AJUDE A<br />
          TIRAR IDEIAS
          <br />
          <em>DO PAPEL.</em>
        </h1>
        <p>
          Participar de um projeto universitário é conectar formação, desenvolvimento e
          prática de engenharia.
        </p>
      </section>
      <section className="pad support-options">
        <h2>
          UM PROJETO.
          <br />
          <em>MUITAS FORMAS DE SOMAR.</em>
        </h2>
        <div className="support-row">
          <b>01 / Instituições</b>
          <p>Converse com a equipe sobre colaboração e parcerias.</p>
          <a href="/patrocinadores">Parcerias ↗</a>
        </div>
        <div className="support-row">
          <b>02 / Pessoas</b>
          <p>Conheça as frentes do projeto e acompanhe sua evolução.</p>
          <a href="/blog">Diário ↗</a>
        </div>
        <div className="support-row">
          <b>03 / Apoio financeiro</b>
          {support.pix ? (
            <p>Pix oficial: {support.pix}</p>
          ) : (
            <p>
              Dados para contribuição aguardam confirmação oficial. Nenhum pagamento é
              solicitado neste site.
            </p>
          )}
        </div>
        {support.links.map((l) => (
          <a key={l.url} href={l.url}>
            {l.label} ↗
          </a>
        ))}
      </section>
    </article>
  );
}
