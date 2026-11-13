import { useEffect, useRef, useState } from "react";
import darkLogo from "../../assets/institutional/cefast-dark.svg";
import logo from "../../assets/institutional/cefast-light.svg";

import { portalNavigation } from "./portalContent";

export function SiteHeader({ path }: { path: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    function dismiss(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !header.current?.contains(event.target)
      )
        setMenuOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [menuOpen]);

  return (
    <header
      ref={header}
      className={path === "/" ? "site-header cinematic-header" : "site-header"}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setMenuOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          button.current?.focus();
        }
      }}
    >
      <a className="wordmark" href="/" aria-label="CEFAST Baja, início">
        <img src={path === "/" ? darkLogo : logo} alt="" width="54" height="48" />
        <span>
          CEFAST <small>BAJA</small>
        </span>
      </a>
      <button
        ref={button}
        className="menu-toggle"
        type="button"
        aria-controls="main-navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "Fechar" : "Menu"}{" "}
        <span aria-hidden="true">{menuOpen ? "×" : "+"}</span>
      </button>
      <nav
        className={menuOpen ? "navigation is-open" : "navigation"}
        id="main-navigation"
        aria-label="Navegação principal"
      >
        {portalNavigation.map(([href, label]) => (
          <a
            key={href}
            href={href}
            aria-current={
              path === href || (href !== "/" && path.startsWith(href + "/"))
                ? "page"
                : undefined
            }
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </a>
        ))}
        <a
          className="header-support"
          href="/apoie"
          aria-current={path === "/apoie" ? "page" : undefined}
        >
          Apoie a CEFAST <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  );
}
