import {
  CanvasTexture,
  Mesh,
  MeshStandardMaterial,
  PlaneGeometry,
  RepeatWrapping,
  SRGBColorSpace,
} from "three";
import soilUrl from "../assets/editorial/soil-640.webp";

export function createDirtGround(onTextureReady: () => void) {
  const geometry = new PlaneGeometry(36, 36, 96, 96);
  geometry.rotateX(-Math.PI / 2);
  const vertices = geometry.attributes.position;
  for (let index = 0; index < vertices.count; index++) {
    const x = vertices.getX(index);
    const z = vertices.getZ(index);
    // Preserve the tire contact plane and increase the relief away from the car.
    const amplitude = Math.min(1, Math.max(0, (Math.hypot(x, z) - 1.65) / 2));
    const height = Math.sin(2.1 * x + z) * Math.cos(1.7 * z) * 0.085;
    vertices.setY(index, amplitude * height);
  }
  geometry.computeVertexNormals();

  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  const context = canvas.getContext("2d");
  const surface = new CanvasTexture(canvas);
  surface.wrapS = surface.wrapT = RepeatWrapping;
  surface.repeat.set(12, 12);
  surface.colorSpace = SRGBColorSpace;
  surface.anisotropy = 4;

  const material = new MeshStandardMaterial({
    color: 0x9f8162,
    roughness: 0.97,
    bumpScale: 0.065,
  });
  const floor = new Mesh(geometry, material);
  floor.receiveShadow = true;

  let disposed = false;
  const image = new Image();
  image.onload = () => {
    if (disposed || !context) return;
    const half = canvas.width / 2;
    const drawSoil = () => context.drawImage(image, 18, 22, 425, 380, 0, 0, half, half);
    // Mirror the soil sample across both axes to avoid hard seams between repeats.
    drawSoil();
    context.setTransform(-1, 0, 0, 1, canvas.width, 0);
    drawSoil();
    context.setTransform(1, 0, 0, -1, 0, canvas.height);
    drawSoil();
    context.setTransform(-1, 0, 0, -1, canvas.width, canvas.height);
    drawSoil();
    surface.needsUpdate = true;
    material.map = surface;
    material.bumpMap = surface;
    material.color.setHex(0xc4a47f);
    material.needsUpdate = true;
    onTextureReady();
  };
  image.src = soilUrl;

  return {
    floor,
    dispose() {
      disposed = true;
      image.onload = null;
      geometry.dispose();
      material.dispose();
      surface.dispose();
    },
  };
}
