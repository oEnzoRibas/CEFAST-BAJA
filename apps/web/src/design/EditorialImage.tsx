import { useState } from "react";
import type { ImgHTMLAttributes } from "react";
const files = import.meta.glob<string>(
  ["../assets/editorial/*.webp", "!../assets/editorial/road-*.webp"],
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);
const widths = {
  baja: [640, 1280],
  soil: [640, 1280],
  wheel: [340],
  side: [640, 1440],
  field: [640, 1018],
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
