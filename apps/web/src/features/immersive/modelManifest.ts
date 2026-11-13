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
      displayRotationX?: number;
      camera: readonly [CameraPose, CameraPose, CameraPose];
    };

export const prototype: ModelManifest = {
  status: "approved",
  url: new URL(
    "../../assets/institutional/cefast-assembly-v3.glb",
    import.meta.url,
  ).href,
  format: "glb",
  units: "m",
  axes: "Y-up",
  source: {
    revision: "ASSEMBLY_3 v3",
    sha256: "d71abe6d36ac13509045603228f32ac5117037cee782d1f7585675ba2c5c4edf",
  },
  approval: {
    reference: "CEFAST owner authorization in project conversation, 2026-11-13",
  },
  components: [],
  displayRotationX: -Math.PI / 2,
  camera: [
    { position: [3.2, 2.1, 2.5], target: [0, 0.5, -0.73] },
    { position: [2.65, 1.85, 1.8], target: [0, 0.54, -0.73] },
    { position: [3.7, 1.6, -1.65], target: [0, 0.5, -0.73] },
  ],
};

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
      !Number.isFinite(manifest.displayRotationX ?? 0) ||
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
