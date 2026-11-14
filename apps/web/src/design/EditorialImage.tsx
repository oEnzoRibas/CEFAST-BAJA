import { useState } from "react";
import type { ImgHTMLAttributes } from "react";
const files = import.meta.glob<string>(
  "../assets/editorial/{hero-ufv,terrain-sae,field-univates,field,wheel,side}-*.webp",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);
const widths = {
  "hero-ufv": [640, 993],
  "terrain-sae": [640, 1024],
  wheel: [340],
  side: [640, 1440],
  field: [640, 1018],
  "field-univates": [640, 1440],
} as const;
type Variant = keyof typeof widths;
type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet"> & {
  variant: Variant;
  fallback?: string;
};
export function EditorialImage({ variant, fallback, alt, ...props }: Props) {
  const [failed, setFailed] = useState(false);
  function url(width: number) {
    return files[`../assets/editorial/${variant}-${width}.webp`];
  }
  if (failed && !fallback) return null;
  return (
    <img
      {...props}
      alt={alt}
      src={failed ? fallback : url(widths[variant].at(-1)!)}
      srcSet={
        failed
          ? undefined
          : widths[variant].map((width) => `${url(width)} ${width}w`).join(", ")
      }
      onError={() => setFailed(true)}
    />
  );
}
