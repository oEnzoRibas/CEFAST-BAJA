import { useEffect, useRef, useState } from "react";
import { navigation } from "./content";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("inicio");
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const threshold = (header.current?.offsetHeight ?? 100) + 80;
      let active: string = "inicio";
      for (const [id] of navigation) {
        if (
          (document.getElementById(id)?.getBoundingClientRect().top ??
            Infinity) <= threshold
        )
          active = id;
      }
      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 4
      )
        active = "contato";
      setActiveSection(active);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const outside = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !header.current?.contains(event.target)
      )
        setMenuOpen(false);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    document.addEventListener("pointerdown", outside);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("pointerdown", outside);
    };
  }, []);

  return (
    <header
      ref={header}
      className="site-header"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setMenuOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <a
        className="wordmark"
        href="#inicio"
        aria-label="CEFAST Baja — início"
        onClick={() => setMenuOpen(false)}
      >
        <span className="brand-symbol" aria-hidden="true">
          C/
        </span>
        <span>
          CEFAST<small>BAJA TEAM</small>
        </span>
      </a>
      <button
        className="menu-toggle"
        ref={menuButton}
        type="button"
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "Fechar" : "Menu"}
        <span aria-hidden="true">{menuOpen ? "×" : "+"}</span>
      </button>
      <nav
        id="main-navigation"
        aria-label="Navegação principal"
        className={menuOpen ? "navigation is-open" : "navigation"}
      >
        {navigation.map(([id, label], index) => (
          <a
            href={`#${id}`}
            key={id}
            aria-current={activeSection === id ? "location" : undefined}
            onClick={() => {
              setMenuOpen(false);
              setActiveSection(id);
              document.getElementById(id)?.focus({ preventScroll: true });
            }}
          >
            <span className="nav-number" aria-hidden="true">
              {String(index).padStart(2, "0")}
            </span>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
