import { useState } from "react";
import type { ImgHTMLAttributes } from "react";
const files = import.meta.glob<string>(
  "../assets/editorial/{rally,baja-bug,concept,trail,wheel,field}-*.webp",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);
const widths = {
  rally: [640, 1280, 1920],
  "baja-bug": [640, 1280, 1920],
  wheel: [340],
  trail: [596],
  concept: [640, 1024],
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
