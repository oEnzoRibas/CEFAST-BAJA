import { articles, newsCategories } from "./portalContent";
import { formatDate } from "./formatDate";
import { PageIntro } from "./PortalLayout";

export function NewsPage() {
  const current = new URLSearchParams(window.location.search).get("categoria");
  const category = newsCategories.find((item) => item === current);
  const entries = articles.filter(
    (item) => !category || item.category === category,
  );
  return (
    <>
      <PageIntro label="Notícias" title="Blog">
        <p>Acompanhe as novidades da equipe, da oficina às competições.</p>
      </PageIntro>
      <section className="portal-width portal-section">
        <nav
          className="news-filter"
          aria-label="Filtrar notícias por categoria"
        >
          <a href="/blog" aria-current={!category ? "page" : undefined}>
            Todas
          </a>
          {newsCategories.map((item) => (
            <a
              key={item}
              href={`/blog?categoria=${encodeURIComponent(item)}`}
              aria-current={category === item ? "page" : undefined}
            >
              {item}
            </a>
          ))}
        </nav>
        {entries.length ? (
          <div className="news-grid">
            {entries.map((item) => (
              <article key={item.slug}>
                <img src={item.image.src} alt={item.image.alt} loading="lazy" />
                <p className="kicker">
                  {item.category} ·{" "}
                  <time dateTime={item.date}>{formatDate(item.date)}</time>
                </p>
                <h2>
                  <a href={`/blog/${item.slug}`}>{item.title}</a>
                </h2>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>
        ) : (
          <p className="empty-news">
            {category
              ? `Nenhuma notícia publicada em ${category}.`
              : "As primeiras notícias serão publicadas após a revisão editorial."}
          </p>
        )}
      </section>
    </>
  );
}

export function ArticlePage({ slug }: { slug: string }) {
  const item = articles.find((entry) => entry.slug === slug);
  if (!item) return <NotFoundPage />;
  const url = encodeURIComponent(
    new URL(window.location.pathname, window.location.origin).href,
  );
  return (
    <>
      <PageIntro label={item.category} title={item.title}>
        <p>{item.summary}</p>
        <time dateTime={item.date}>{formatDate(item.date)}</time>
      </PageIntro>
      <article className="portal-width portal-section reading-column">
        <img src={item.image.src} alt={item.image.alt} />
        {item.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
        <nav className="portal-actions" aria-label="Compartilhar notícia">
          <a
            className="quiet-link"
            href={`https://wa.me/?text=${encodeURIComponent(item.title)}%20${url}`}
          >
            WhatsApp ↗
          </a>
          <a
            className="quiet-link"
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`}
          >
            LinkedIn ↗
          </a>
        </nav>
        <a className="quiet-link" href="/blog">
          Voltar ao blog
        </a>
      </article>
    </>
  );
}

export function NotFoundPage() {
  return (
    <div className="portal-width portal-section">
      <h1>Página não encontrada</h1>
      <p>Este endereço não corresponde a uma página do portal.</p>
      <a className="action" href="/">
        Voltar à Home
      </a>
    </div>
  );
}
