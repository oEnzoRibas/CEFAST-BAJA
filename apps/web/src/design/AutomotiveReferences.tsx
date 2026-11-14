import { automotiveReferences } from "../content/institution";

export function AutomotiveReferences() {
  return (
    <div className="automotive-references">
      <p>Marcas ilustrativas, sem vínculo de patrocínio com a CEFAST Baja.</p>
      <ul aria-label="Referências automotivas">
        {automotiveReferences.map(({ name, url }) => (
          <li key={name}>
            <a href={url}>
              {name} <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
