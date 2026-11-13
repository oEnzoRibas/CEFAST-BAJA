import { formatDate } from "./formatDate";
import { PageIntro } from "./PortalLayout";
import {
  officialContact,
  selection,
  sponsors,
  sponsorTiers,
  support,
} from "./portalContent";

function CommercialContact() {
  return officialContact.commercialEmail ? (
    <a className="action" href={`mailto:${officialContact.commercialEmail}`}>
      Contato comercial ↗
    </a>
  ) : (
    <a className="quiet-link" href="/#contato">
      Consulte os canais oficiais ↗
    </a>
  );
}

export function SponsorsPage() {
  return (
    <>
      <PageIntro label="Parcerias" title="Patrocinadores">
        <p>
          Parcerias ajudam a transformar o projeto universitário em um veículo
          que pode ser construído, testado e levado à competição.
        </p>
      </PageIntro>
      <section className="portal-width portal-section">
        <h2>Conheça as parcerias</h2>
        {sponsors.length === 0 && (
          <p>A lista de patrocinadores está em confirmação com a equipe.</p>
        )}
        {sponsorTiers.map((tier) => {
          const entries = sponsors.filter((item) => item.tier === tier);
          if (!entries.length) return null;
          return (
            <section className="sponsor-tier" data-tier={tier} key={tier}>
              <h3>{tier}</h3>
              <ul>
                {entries.map((item) => (
                  <li key={item.name}>
                    <img src={item.logo} alt="" loading="lazy" />
                    <h4>{item.name}</h4>
                    {item.description && <p>{item.description}</p>}
                    {item.url && <a href={item.url}>Visitar site ↗</a>}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </section>
      <section className="portal-width portal-section ruled-section">
        <h2>Seja um parceiro</h2>
        <p>
          Materiais, serviços e apoio institucional podem ajudar nas etapas de
          fabricação, testes e participação em competições.
        </p>
        <CommercialContact />
      </section>
    </>
  );
}

export function SelectionPage() {
  return (
    <>
      <PageIntro label="Faça parte da equipe" title="Processo seletivo">
        <p>
          O processo seletivo é a porta de entrada para atuar em Engenharia,
          Gestão ou Marketing.
        </p>
      </PageIntro>
      <section className="portal-width portal-section reading-column">
        {selection.status === "closed" ? (
          <>
            <h2>Inscrições fechadas</h2>
            <p>
              Novas oportunidades serão divulgadas após a confirmação do próximo
              edital.
            </p>
            {selection.guidance && (
              <a className="action" href={selection.guidance.url}>
                {selection.guidance.label}
              </a>
            )}
          </>
        ) : (
          <>
            <h2>Inscrições abertas</h2>
            <p>
              Prazo:{" "}
              <time dateTime={selection.deadline}>
                {formatDate(selection.deadline)}
              </time>
            </p>
            <div className="portal-actions">
              <a className="action" href={selection.noticeUrl}>
                Consultar edital ↗
              </a>
              {selection.applicationUrl && (
                <a className="quiet-link" href={selection.applicationUrl}>
                  Acessar inscrições ↗
                </a>
              )}
            </div>
            <h3>Cronograma</h3>
            <ol>
              {selection.schedule.map((item) => (
                <li key={item.date + item.label}>
                  <time dateTime={item.date}>{formatDate(item.date)}</time> ·{" "}
                  {item.label}
                </li>
              ))}
            </ol>
          </>
        )}
        <a className="quiet-link" href="/sobre">
          Conheça as áreas da equipe ↗
        </a>
      </section>
    </>
  );
}

export function SupportPage() {
  return (
    <>
      <PageIntro label="Apoio institucional" title="Apoie a CEFAST">
        <p>
          Conheça as formas de contribuir com o desenvolvimento do projeto Baja.
        </p>
      </PageIntro>
      <section className="portal-width portal-section">
        <h2>Como contribuir</h2>
        <p>
          {support.destination ??
            "A destinação dos recursos e os canais de contribuição serão divulgados após confirmação pela equipe."}
        </p>
        {support.pix && (
          <p>
            Chave PIX: <code>{support.pix}</code>
          </p>
        )}
        {support.qr && (
          <img
            className="support-qr"
            src={support.qr}
            alt="QR Code oficial de apoio"
            width="180"
            height="180"
          />
        )}
        {support.links.length > 0 && (
          <ul>
            {support.links.map((link) => (
              <li key={link.url}>
                <a href={link.url}>{link.label}</a>
              </li>
            ))}
          </ul>
        )}
        {support.supporters.length > 0 && (
          <>
            <h3>Apoiadores</h3>
            <ul>
              {support.supporters.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </>
        )}
        <a className="quiet-link" href="/patrocinadores">
          Conheça as parcerias ↗
        </a>
      </section>
    </>
  );
}
