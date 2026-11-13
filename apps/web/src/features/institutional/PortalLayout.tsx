import type { ReactNode } from "react";
import logo from "../../assets/institutional/cefast-dark.svg";
import { MotionPreference } from "../../components/MotionPreference";
import { officialContact, portalNavigation } from "./portalContent";
import { SiteHeader } from "./SiteHeader";

export function PortalLayout({
  path,
  children,
}: {
  path: string;
  children: ReactNode;
}) {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <SiteHeader path={path} />
      <main id="conteudo" tabIndex={-1}>
        {children}
      </main>
      <footer className="portal-footer" id="contato" tabIndex={-1}>
        <div className="portal-width footer-grid">
          <div>
            <a className="wordmark" href="/" aria-label="CEFAST Baja, início">
              <img src={logo} alt="" width="68" height="61" />
              <span>
                CEFAST <small>BAJA</small>
              </span>
            </a>
            <p>Equipe universitária de engenharia off-road.</p>
          </div>
          <nav aria-label="Links do rodapé">
            {portalNavigation.slice(1).map(([href, label]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
            <a href="/apoie">Apoie a CEFAST</a>
          </nav>
          <div>
            <h2>Contato</h2>
            {officialContact.links.length ? (
              officialContact.links.map(({ label, url }) => (
                <p key={url}>
                  <a href={url}>{label}</a>
                </p>
              ))
            ) : (
              <p>Canais oficiais em confirmação.</p>
            )}
            <MotionPreference />
          </div>
        </div>
      </footer>
    </>
  );
}

export function PageIntro({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-intro">
      <div className="portal-width">
        <p className="kicker">{label}</p>
        <h1>{title}</h1>
        {children}
      </div>
    </section>
  );
}
