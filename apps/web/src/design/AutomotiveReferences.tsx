import { automotiveTiers } from "../content/institution";

const logos = import.meta.glob<string>("../assets/brands/*.{svg,png}", {
  eager: true,
  query: "?url",
  import: "default",
});
type Brand = (typeof automotiveTiers)[number]["brands"][number];

function BrandList({
  brands,
  featured = false,
}: {
  brands: readonly Brand[];
  featured?: boolean;
}) {
  return (
    <ul aria-label="Referências automotivas">
      {brands.map(({ id, name, url }) => (
        <li key={id}>
          <a href={url}>
            {featured && (
              <div className="automotive-mark" data-dark={id === "mitsubishi"}>
                <img
                  src={logos[`../assets/brands/${id}.${id === "nissan" ? "png" : "svg"}`]}
                  alt=""
                />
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
  );
}

export function AutomotiveReferences({ featured = false }: { featured?: boolean }) {
  return (
    <div className="automotive-references" data-featured={featured}>
      <p>
        Marcas ilustrativas, sem vínculo de patrocínio com a CEFAST Baja.
        {featured && " Os níveis de patrocínio são demonstrativos."}
      </p>
      {featured ? (
        automotiveTiers.map(({ id, label, brands }) => (
          <section
            className="automotive-tier"
            data-tier={id}
            key={id}
            aria-labelledby={`tier-${id}`}
          >
            <h2 id={`tier-${id}`}>{label}</h2>
            <BrandList brands={brands} featured />
          </section>
        ))
      ) : (
        <BrandList
          brands={[...automotiveTiers[0].brands, automotiveTiers[1].brands[0]]}
        />
      )}
    </div>
  );
}
