import catalog from "../../vehicle-assets/catalog.json" with { type: "json" };
import type { ModelManifest } from "./modelContract";
export { approvedModel } from "./modelContract";
export type { ModelManifest } from "./modelContract";
// Catalog paths are relative to vehicle-assets; the viewer has no vehicle-specific names.
type CatalogManifest = Extract<ModelManifest, { status: "approved" }> & {
  model: string;
  detailModel?: string;
};
const manifests = import.meta.glob<{ default: CatalogManifest }>(
  "../../vehicle-assets/*/manifest.json",
  { eager: true },
);
const models = import.meta.glob("../../vehicle-assets/*/*.glb", {
  eager: true,
  query: "?url",
  import: "default",
});
const entry = catalog.vehicles.find((item) => item.id === catalog.active);
const selected = entry && manifests["../../vehicle-assets/" + entry.manifest]?.default;
export const prototype: ModelManifest = selected
  ? {
      ...selected,
      detailUrl: selected.detailModel
        ? (models["../../vehicle-assets/" + selected.detailModel] as string)
        : undefined,
      url: models["../../vehicle-assets/" + selected.model] as string,
    }
  : { status: "unavailable" };
