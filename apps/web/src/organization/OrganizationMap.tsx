import { useRef, useState } from "react";
import { nodes } from "./structure";
const initialView = { x: 360, y: -50, w: 1150 };
const normalize = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
export default function OrganizationMap() {
  const [selected, setSelected] = useState("captain"),
    [query, setQuery] = useState(""),
    [collapsed, setCollapsed] = useState<string[]>([]),
    [view, setView] = useState(initialView);
  const svg = useRef<SVGSVGElement>(null);
  const drag = useRef<{ x: number; y: number; vx: number; vy: number } | null>(null);
  const chosen = nodes.find((n) => n.id === selected)!;
  const visible = nodes.filter((n) => {
    let parent = n.parent;
    while (parent) {
      if (collapsed.includes(parent)) return false;
      parent = nodes.find((p) => p.id === parent)?.parent;
    }
    return true;
  });
  const center = (id: string) => {
    const n = nodes.find((n) => n.id === id);
    if (!n) return;
    setCollapsed([]);
    setSelected(id);
    setView((v) => ({ ...v, x: n.x + 105 - v.w / 2, y: n.y - 170 }));
  };
  const zoom = (factor: number) =>
    setView((v) => {
      const width = Math.min(2300, Math.max(450, v.w * factor));
      return { x: v.x + (v.w - width) / 2, y: v.y + (v.w - width) * 0.24, w: width };
    });
  return (
    <div className="org-experience">
      <div className="org-tools">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const n = nodes.find((n) => normalize(n.label).includes(normalize(query)));
            if (n) {
              center(n.id);
              requestAnimationFrame(() =>
                document.getElementById(`org-${n.id}`)?.focus(),
              );
            }
          }}
        >
          <label htmlFor="org-search">Buscar área ou função</label>
          <div>
            <input
              id="org-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ex.: Suspensão"
            />
            <button>Localizar ↗</button>
          </div>
        </form>
        <div className="zoom-tools">
          <button aria-label="Aproximar organograma" onClick={() => zoom(0.8)}>
            ＋
          </button>
          <button aria-label="Afastar organograma" onClick={() => zoom(1.25)}>
            −
          </button>
          <button
            onClick={() => {
              setView({ x: -20, y: -40, w: 2050 });
              setCollapsed([]);
            }}
          >
            Ver tudo
          </button>
          <button onClick={() => center(selected)}>Centralizar</button>
          <button
            onClick={() => {
              setView(initialView);
              setCollapsed([]);
              setQuery("");
              setSelected("captain");
            }}
          >
            Restaurar vista
          </button>
        </div>
      </div>
      {query && !nodes.some((n) => normalize(n.label).includes(normalize(query))) && (
        <p role="status">Nenhuma função encontrada.</p>
      )}
      <div className="org-stage">
        <svg
          ref={svg}
          viewBox={`${view.x} ${view.y} ${view.w} ${view.w * 0.48}`}
          role="group"
          aria-label="Diagrama organizacional interativo"
          onPointerDown={(e) => {
            if (e.button !== 0 || (e.target as Element).closest("button")) return;
            drag.current = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y };
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            if (!d) return;
            const scale = 1 / (svg.current?.getScreenCTM()?.a || 1);
            setView((v) => ({
              ...v,
              x: d.vx - (e.clientX - d.x) * scale,
              y: d.vy - (e.clientY - d.y) * scale,
            }));
          }}
          onPointerUp={() => {
            drag.current = null;
          }}
          onPointerCancel={() => {
            drag.current = null;
          }}
        >
          <defs>
            <pattern id="org-grid" width="30" height="30" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="#42535a" />
            </pattern>
          </defs>
          <rect
            x={view.x}
            y={view.y}
            width={view.w}
            height={view.w * 0.48}
            fill="url(#org-grid)"
          />
          {visible
            .filter((n) => n.parent)
            .map((n) => {
              const p = nodes.find((p) => p.id === n.parent)!;
              return (
                <path
                  key={n.id}
                  d={
                    n.relation === "advice"
                      ? `M${p.x + 105} ${p.y + 35} L${n.x + 105} ${n.y + 35}`
                      : `M${p.x + 105} ${p.y + 80} V${n.y - 35} H${n.x + 105} V${n.y}`
                  }
                  fill="none"
                  stroke={n.relation === "advice" ? "#8f9fa6" : "#be3035"}
                  strokeWidth="2"
                  strokeDasharray={n.relation === "advice" ? "6 6" : undefined}
                />
              );
            })}
          {visible.map((n, i) => (
            <foreignObject key={n.id} x={n.x} y={n.y} width="210" height="90">
              <button
                id={`org-${n.id}`}
                className="org-node"
                aria-pressed={selected === n.id}
                onClick={() => setSelected(n.id)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                    e.preventDefault();
                    const next =
                      visible[
                        (i + (e.key === "ArrowRight" ? 1 : visible.length - 1)) %
                          visible.length
                      ];
                    center(next.id);
                    requestAnimationFrame(() =>
                      document.getElementById(`org-${next.id}`)?.focus(),
                    );
                  }
                  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                    e.preventDefault();
                    setView((v) => ({
                      ...v,
                      y: v.y + (e.key === "ArrowDown" ? 100 : -100),
                    }));
                  }
                }}
              >
                <small>{n.kind}</small>
                <strong>{n.label}</strong>
              </button>
            </foreignObject>
          ))}
        </svg>
        <p className="org-hint">
          Arraste para explorar · ← → percorrem funções · ↑ ↓ movem a vista
        </p>
      </div>
      <div className="org-detail" aria-live="polite">
        <span className="eyebrow">{chosen.kind} / Estrutura documentada</span>
        <h3>{chosen.label}</h3>
        <p>{chosen.description}</p>
        {nodes.some((n) => n.parent === chosen.id) && (
          <button
            aria-expanded={!collapsed.includes(chosen.id)}
            onClick={() =>
              setCollapsed((c) =>
                c.includes(chosen.id)
                  ? c.filter((id) => id !== chosen.id)
                  : [...c, chosen.id],
              )
            }
          >
            {collapsed.includes(chosen.id)
              ? "Expandir ramificações"
              : "Recolher ramificações"}
          </button>
        )}
        <small>
          Linhas contínuas: estrutura operacional O3. Tracejadas: apoio consultivo O1/O4.
          Sem perfis pessoais fictícios.
        </small>
      </div>
    </div>
  );
}
