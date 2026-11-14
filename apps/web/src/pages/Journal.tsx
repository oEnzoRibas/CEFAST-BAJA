import { EditorialImage } from "../design/EditorialImage";
import { useState } from "react";
import { articles, newsCategories, vehicleImages } from "../content/institution";
export default function Journal() {
  const [filter, setFilter] = useState(
    new URLSearchParams(location.search).get("categoria") ?? "Todas",
  );
  const slug = location.pathname.split("/")[2];
  const article = articles.find((a) => a.slug === slug);
  if (slug)
    return (
      <article className="pad journal-page">
        {article ? (
          <>
            <span className="eyebrow">{article.category}</span>
            <h1>{article.title}</h1>
            <time>{article.date}</time>
            <img src={article.image.src} alt={article.image.alt} />
            {article.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </>
        ) : (
          <>
            <h1>PUBLICAÇÃO NÃO ENCONTRADA.</h1>
            <a href="/blog">Voltar ao diário ↗</a>
          </>
        )}
      </article>
    );
  return (
    <article className="journal-page">
      <header className="pad journal-title">
        <span className="eyebrow">REGISTROS / BASTIDORES / CONHECIMENTO</span>
        <h1>
          DIÁRIO
          <br />
          <em>DE CAMPO.</em>
        </h1>
        <p>As histórias por trás da engenharia.</p>
      </header>
      <figure className="journal-image">
        <EditorialImage
          variant="field"
          alt={vehicleImages[3].alt}
          fallback={vehicleImages[3].src}
          sizes="100vw"
          loading="lazy"
        />
        <figcaption>ACERVO CEFAST / RENDER OFICIAL</figcaption>
      </figure>
      <section className="pad">
        <div className="journal-filters" role="group" aria-label="Categorias">
          {["Todas", ...newsCategories].map((c) => (
            <button key={c} aria-pressed={filter === c} onClick={() => setFilter(c)}>
              {c}
            </button>
          ))}
        </div>
        {articles.filter((a) => filter === "Todas" || a.category === filter).length ? (
          articles
            .filter((a) => filter === "Todas" || a.category === filter)
            .map((a) => (
              <a className="article-row" key={a.slug} href={`/blog/${a.slug}`}>
                <time>{a.date}</time>
                <h2>{a.title}</h2>
                <span>↗</span>
              </a>
            ))
        ) : (
          <div className="journal-empty" role="status">
            <span>—</span>
            <h2>
              AS PRÓXIMAS HISTÓRIAS
              <br />
              COMEÇAM AQUI.
            </h2>
            <p>
              Ainda não há publicações oficiais nesta categoria. Notícias, resultados e
              relatos serão incluídos após revisão.
            </p>
          </div>
        )}
      </section>
    </article>
  );
}
