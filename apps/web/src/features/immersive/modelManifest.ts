export type Vector = readonly [number, number, number];
export type CameraPose = { position: Vector; target: Vector };
export type ModelComponent = {
  id: string;
  node: string;
  subsystem?: string;
  explodeOffsetMeters?: Vector;
};

export type ModelManifest =
  | { status: "unavailable" }
  | {
      status: "approved";
      url: string;
      format: "glb" | "gltf";
      units: "m";
      axes: "Y-up";
      source: { revision: string; sha256: string };
      approval: { reference: string };
      components: readonly ModelComponent[];
      camera: readonly [CameraPose, CameraPose, CameraPose];
    };

export const prototype: ModelManifest = { status: "unavailable" };

export function approvedModel(manifest: ModelManifest, origin: string) {
  if (manifest.status !== "approved") return null;
  try {
    const url = new URL(manifest.url, origin);
    const validTransport =
      url.protocol === "https:" ||
      (url.protocol === "http:" && url.origin === new URL(origin).origin);
    if (
      !validTransport ||
      url.username ||
      url.password ||
      !url.pathname.toLowerCase().endsWith("." + manifest.format) ||
      manifest.units !== "m" ||
      manifest.axes !== "Y-up" ||
      !manifest.source.revision.trim() ||
      !/^[a-f0-9]{64}$/i.test(manifest.source.sha256) ||
      !manifest.approval.reference.trim() ||
      manifest.camera.length !== 3 ||
      !manifest.camera.every(
        ({ position, target }) =>
          [position, target].every(
            (vector) => vector.length === 3 && vector.every(Number.isFinite),
          ) && position.some((value, index) => value !== target[index]),
      )
    )
      return null;
    return manifest;
  } catch {
    return null;
  }
}
