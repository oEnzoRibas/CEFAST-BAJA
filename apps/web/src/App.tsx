import { useEffect } from "react";
import {
  AboutPage,
  InstitutionalPage,
} from "./features/institutional/InstitutionalPage";
import { PortalLayout } from "./features/institutional/PortalLayout";
import { VehiclePage } from "./features/institutional/VehiclePage";
import {
  SelectionPage,
  SponsorsPage,
  SupportPage,
} from "./features/institutional/CommunityPages";
import {
  ArticlePage,
  NewsPage,
  NotFoundPage,
} from "./features/institutional/NewsPages";
import { articles } from "./features/institutional/portalContent";
import "./App.css";

const pages = {
  "/": { title: "Engenharia em movimento", Component: InstitutionalPage },
  "/sobre": { title: "Sobre nós", Component: AboutPage },
  "/carros": { title: "O veículo", Component: VehiclePage },
  "/patrocinadores": { title: "Patrocinadores", Component: SponsorsPage },
  "/processo-seletivo": {
    title: "Processo seletivo",
    Component: SelectionPage,
  },
  "/blog": { title: "Blog", Component: NewsPage },
  "/apoie": { title: "Apoie a CEFAST", Component: SupportPage },
} as const;

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const page = Object.hasOwn(pages, path)
    ? pages[path as keyof typeof pages]
    : undefined;
  const articleSlug = /^\/blog\/([a-z0-9-]+)$/.exec(path)?.[1];
  const article = articles.find((item) => item.slug === articleSlug);
  const title = page?.title ?? article?.title ?? "Página não encontrada";

  useEffect(() => {
    document.title = `${title} | CEFAST Baja`;
    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView({ behavior: "instant" });
  }, [title]);

  return (
    <PortalLayout path={path}>
      {page ? (
        <page.Component />
      ) : articleSlug ? (
        <ArticlePage slug={articleSlug} />
      ) : (
        <NotFoundPage />
      )}
    </PortalLayout>
  );
}
