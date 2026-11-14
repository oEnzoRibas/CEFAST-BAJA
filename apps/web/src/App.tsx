import { lazy, Suspense, useEffect } from "react";
import { Shell } from "./shell/Shell";
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Cars = lazy(() => import("./pages/Cars"));
const Community = lazy(() => import("./pages/Community"));
const Journal = lazy(() => import("./pages/Journal"));
export default function App() {
  const path = location.pathname.replace(/\/+$/, "") || "/";
  useEffect(() => {
    document.documentElement.dataset.motion =
      localStorage.getItem("cefast-motion") ?? "full";
    document.title = "CEFAST Baja — Engineered for the Extreme";
  }, []);
  return (
    <Shell>
      <Suspense
        fallback={
          <p className="page-loading" role="status">
            Abrindo o próximo capítulo…
          </p>
        }
      >
        {path === "/" ? (
          <Home />
        ) : path === "/sobre" ? (
          <About />
        ) : path === "/carros" ? (
          <Cars />
        ) : path === "/blog" || path.startsWith("/blog/") ? (
          <Journal />
        ) : ["/apoie", "/patrocinadores", "/processo-seletivo"].includes(path) ? (
          <Community path={path} />
        ) : (
          <section className="pad missing">
            <h1>FORA DA ROTA.</h1>
            <a href="/">Voltar ao início ↗</a>
          </section>
        )}
      </Suspense>
    </Shell>
  );
}
