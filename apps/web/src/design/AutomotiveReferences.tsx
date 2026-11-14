import { automotiveReferences } from "../content/institution";
import ford from "../assets/brands/ford.svg";
import mitsubishi from "../assets/brands/mitsubishi.svg";
import nissan from "../assets/brands/nissan.png";

const logos = {
  Ford: { src: ford, width: 80, height: 30 },
  "Mitsubishi Motors": { src: mitsubishi, width: 88, height: 62 },
  Nissan: { src: nissan, width: 200, height: 200 },
};

export function AutomotiveReferences({ featured = false }: { featured?: boolean }) {
  return (
    <div className="automotive-references" data-featured={featured}>
      <p>Marcas ilustrativas, sem vínculo de patrocínio com a CEFAST Baja.</p>
      <ul aria-label="Referências automotivas">
        {automotiveReferences.map(({ name, url }) => (
          <li key={name}>
            <a href={url}>
              {featured && (
                <div className="automotive-mark" data-dark={name === "Mitsubishi Motors"}>
                  <img {...logos[name]} alt="" />
                </div>
              )}
              <div className="automotive-link-label">
                {name}
                {featured && <small>Site oficial</small>}
                <span aria-hidden="true">↗</span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
