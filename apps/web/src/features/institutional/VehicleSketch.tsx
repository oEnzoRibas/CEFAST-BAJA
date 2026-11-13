import { useId } from "react";

export function VehicleSketch({
  highlight,
}: {
  highlight?: readonly [number, number];
}) {
  const id = useId();
  return (
    <figure className="vehicle-sketch">
      <div className="drawing-top">
        <span>ESTUDO DE FORMA / OFF-ROAD</span>
        <span>VISTA LATERAL</span>
      </div>
      <svg
        viewBox="0 0 700 360"
        role="img"
        aria-labelledby={`${id}-title ${id}-description`}
      >
        <title id={`${id}-title`}>
          Ilustração conceitual de um veículo off-road
        </title>
        <desc id={`${id}-description`}>
          Desenho esquemático decorativo. Não representa o veículo ou as
          especificações da CEFAST.
        </desc>
        <defs>
          <pattern
            id={`${id}-grid`}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke="currentColor"
              strokeWidth=".4"
              opacity=".18"
            />
          </pattern>
        </defs>
        <rect width="700" height="360" fill={`url(#${id}-grid)`} />
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        >
          <path
            opacity=".3"
            strokeDasharray="5 6"
            d="M40 277H660M139 76V318M557 76V318"
          />
          <path d="M140 244 220 222 285 114 389 114 461 213 552 238 514 266 204 266Z" />
          <path d="m220 222 169-108-28 125-76-125m76 125 100-26-72-99m-169 108 141 17 153 27M285 114l-12-24h109l7 24M204 266l16-44 141 17 100-26 53 53" />
          <path d="m240 218 37-68 65 77m18 11 57-71 29 47M361 239v27M174 226l-30-36H91m370 23 42-26h48l39 35" />
          <path stroke="#ed1c24" strokeWidth="4" d="m223 225 138 14 100-26" />
          <g fill="#071c32">
            <circle cx="145" cy="263" r="54" />
            <circle cx="552" cy="263" r="54" />
          </g>
          <g strokeWidth="1">
            <circle cx="145" cy="263" r="37" />
            <circle cx="552" cy="263" r="37" />
            <circle cx="145" cy="263" r="14" />
            <circle cx="552" cy="263" r="14" />
          </g>
          <path
            opacity=".5"
            d="M196 330H500m-304-5v10m304-10v10M418 106l43-44h123"
          />
        </g>
        {highlight && (
          <g
            className="sketch-marker"
            transform={`translate(${highlight[0]} ${highlight[1]})`}
            aria-hidden="true"
          >
            <circle
              r="26"
              fill="#ff8186"
              fillOpacity=".18"
              stroke="#ff8186"
              strokeWidth="2"
            />
            <circle r="6" fill="#ff8186" />
            <path
              d="M-36 0h12M24 0h12M0-36v12M0 24v12"
              stroke="#ff8186"
              strokeWidth="2"
            />
          </g>
        )}
        <text
          x="470"
          y="53"
          fill="currentColor"
          fontSize="11"
          fontFamily="monospace"
        >
          CONCEITO ILUSTRATIVO
        </text>
      </svg>
      <figcaption>
        Ilustração conceitual. O veículo oficial será apresentado após validação
        da equipe.
      </figcaption>
    </figure>
  );
}
