import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import logo from "../assets/institutional/cefast-dark.svg";
const routes = [
  ["/", "Início"],
  ["/sobre", "A equipe"],
  ["/carros", "A máquina"],
  ["/patrocinadores", "Parceiros"],
  ["/processo-seletivo", "Faça parte"],
  ["/apoie", "Apoie"],
] as const;
export function Shell({ children }: { children: ReactNode }) {
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const scroll = () => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView();
        observer.disconnect();
      }
    };
    const observer = new MutationObserver(scroll);
    observer.observe(document.body, { childList: true, subtree: true });
    scroll();
    return () => observer.disconnect();
  }, []);
  const [open, setOpen] = useState(false);
  const [reduced, setReduced] = useState(
    () => localStorage.getItem("cefast-motion") === "reduce",
  );
  return (
    <>
      <a className="skip" href="#main">
        Pular para conteúdo
      </a>
      <header className="masthead">
        <a href="/" className="brand" aria-label="CEFAST Baja — início">
          <img src={logo} alt="" />
          <span>
            CEFAST<small>BAJA / CEFET-MG</small>
          </span>
        </a>
        <span className="masthead-note">ENGINEERED FOR THE EXTREME</span>
        <button
          aria-expanded={open}
          aria-controls="navigation"
          ref={menuButton}
          onClick={() => setOpen(!open)}
        >
          {open ? "Fechar ×" : "Explorar +"}
        </button>
      </header>
      <nav
        id="navigation"
        className={open ? "navigation open" : "navigation"}
        aria-label="Principal"
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setOpen(false);
            menuButton.current?.focus();
          }
        }}
      >
        {routes.map(([href, label], i) => (
          <a
            key={href}
            href={href}
            aria-current={location.pathname === href ? "page" : undefined}
          >
            <small>0{i + 1}</small>
            {label}
            <span>↗</span>
          </a>
        ))}
      </nav>
      <aside className="side-rail" aria-hidden="true">
        <span>CEFAST / BAJA</span>
        <span>ENGENHARIA EM CAMPO</span>
      </aside>
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <footer className="footer">
        <a href="/apoie">
          O próximo passo
          <br />
          <strong>é coletivo. ↗</strong>
        </a>
        <div>
          <p>CEFAST Baja · CEFET-MG</p>
          <p>Equipe universitária de engenharia off-road.</p>
          <p className="footer-credit">
            Desenvolvido por <a href="https://oenzoribas.com/pt">Enzo Ribas</a>
            {" · "}
            <a href="https://github.com/oEnzoRibas">GitHub</a>
          </p>
          <button
            aria-pressed={reduced}
            onClick={() => {
              const value = !reduced;
              setReduced(value);
              document.documentElement.dataset.motion = value ? "reduce" : "full";
              localStorage.setItem("cefast-motion", value ? "reduce" : "full");
            }}
          >
            {reduced ? "Ativar movimento" : "Reduzir movimento"}
          </button>
        </div>
      </footer>
    </>
  );
}
