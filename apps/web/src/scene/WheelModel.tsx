import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import {
  ACESFilmicToneMapping,
  CanvasTexture,
  CylinderGeometry,
  DirectionalLight,
  Group,
  HemisphereLight,
  InstancedMesh,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  PerspectiveCamera,
  PMREMGenerator,
  RepeatWrapping,
  Scene,
  TorusGeometry,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export default function WheelModel({
  turns,
  drawRef,
  ready,
}: {
  turns: RefObject<number>;
  drawRef: RefObject<(() => void) | null>;
  ready: () => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }
    const scene = new Scene();
    const camera = new PerspectiveCamera(34, 1, 0.1, 50);
    camera.position.set(2.25, 0.92, 5.93);
    camera.lookAt(0, 0, 0);
    const key = new DirectionalLight(0xffdfb9, 3.8);
    key.position.set(-3, 5, 3);
    const rim = new DirectionalLight(0xc8d9ff, 2);
    rim.position.set(3, 2, -2);
    scene.add(key, rim, new HemisphereLight(0xfffaf2, 0x685848, 0.9));
    const room = new RoomEnvironment();
    const pmrem = new PMREMGenerator(renderer);
    const environment = pmrem.fromScene(room, 0.1, 0.1, 100, { size: 128 });
    pmrem.dispose();
    room.dispose();
    scene.environment = environment.texture;
    scene.environmentIntensity = 0.52;
    const wheel = new Group();
    scene.add(wheel);
    const grain = document.createElement("canvas");
    grain.width = grain.height = 64;
    const grainContext = grain.getContext("2d");
    if (grainContext) {
      const pixels = grainContext.createImageData(grain.width, grain.height);
      for (let index = 0; index < pixels.data.length; index += 4) {
        const shade = 116 + ((index * 31 + (index >>> 4) * 17) % 51);
        pixels.data.set([shade, shade, shade, 255], index);
      }
      grainContext.putImageData(pixels, 0, 0);
    }
    const rubberGrain = new CanvasTexture(grain);
    rubberGrain.wrapS = rubberGrain.wrapT = RepeatWrapping;
    rubberGrain.repeat.set(5, 3);
    const rubber = new MeshStandardMaterial({
      color: 0x353433,
      roughness: 0.9,
      bumpMap: grainContext ? rubberGrain : null,
      bumpScale: 0.035,
    });
    const steel = new MeshStandardMaterial({
      color: 0xaeb6be,
      metalness: 0.74,
      roughness: 0.27,
    });
    const dark = new MeshStandardMaterial({
      color: 0x363b42,
      metalness: 0.2,
      roughness: 0.52,
    });
    const accent = new MeshStandardMaterial({ color: 0xa92527, roughness: 0.48 });
    const tire = new Mesh(new TorusGeometry(0.92, 0.24, 24, 64), rubber);
    tire.scale.z = 1.55;
    wheel.add(tire);
    function cylinder(
      radius: number,
      depth: number,
      z: number,
      material: MeshStandardMaterial,
    ) {
      const mesh = new Mesh(new CylinderGeometry(radius, radius, depth, 48), material);
      mesh.rotation.x = Math.PI / 2;
      mesh.position.z = z;
      wheel.add(mesh);
    }
    cylinder(0.75, 0.46, 0, dark);
    cylinder(0.23, 0.11, 0.28, steel);
    cylinder(0.12, 0.04, 0.35, accent);
    const lip = new Mesh(new TorusGeometry(0.68, 0.045, 10, 56), steel);
    lip.position.z = 0.255;
    wheel.add(lip);
    const spokeGeometry = new RoundedBoxGeometry(0.46, 0.108, 0.06, 1, 0.021);
    const lugGeometry = new CylinderGeometry(0.032, 0.036, 0.04, 6);
    for (let index = 0; index < 6; index++) {
      const angle = (index * Math.PI) / 3;
      const spoke = new Mesh(spokeGeometry, steel);
      spoke.position.set(Math.cos(angle) * 0.43, Math.sin(angle) * 0.43, 0.27);
      spoke.rotation.z = angle;
      wheel.add(spoke);
      const lug = new Mesh(lugGeometry, steel);
      lug.rotation.x = Math.PI / 2;
      lug.position.set(Math.cos(angle) * 0.17, Math.sin(angle) * 0.17, 0.35);
      wheel.add(lug);
    }
    const tread = new InstancedMesh(
      new RoundedBoxGeometry(0.19, 0.12, 0.2, 1, 0.024),
      rubber,
      72,
    );
    const stamp = new Object3D();
    for (let index = 0; index < 72; index++) {
      const row = index % 3;
      const angle = ((Math.floor(index / 3) + row * 0.31) * Math.PI) / 12;
      const radius = row === 1 ? 1.16 : 1.127;
      stamp.position.set(
        radius * Math.sin(angle),
        radius * Math.cos(angle),
        (row - 1) * 0.16,
      );
      stamp.rotation.set(0, 0, -angle + (row - 1) * 0.13);
      stamp.updateMatrix();
      tread.setMatrixAt(index, stamp.matrix);
    }
    wheel.add(tread);
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.domElement.setAttribute("aria-hidden", "true");
    element.append(renderer.domElement);
    let frame = 0;
    let visible = false;
    const draw = () => {
      if (frame || !visible || document.hidden) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!visible || document.hidden) return;
        wheel.rotation.z = -turns.current * Math.PI * 2;
        renderer.render(scene, camera);
      });
    };
    drawRef.current = draw;
    const resize = new ResizeObserver(() => {
      if (!element.clientWidth || !element.clientHeight) return;
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.25, 760 / element.clientWidth));
      renderer.setSize(element.clientWidth, element.clientHeight, false);
      camera.aspect = element.clientWidth / element.clientHeight;
      camera.updateProjectionMatrix();
      draw();
    });
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      draw();
    });
    resize.observe(element);
    intersection.observe(element);
    document.addEventListener("visibilitychange", draw);
    ready();
    return () => {
      cancelAnimationFrame(frame);
      drawRef.current = null;
      resize.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", draw);
      const geometries = new Set(
        wheel.children
          .filter((child) => child instanceof Mesh)
          .map((child) => child.geometry),
      );
      for (const geometry of geometries) geometry.dispose();
      for (const material of [rubber, steel, dark, accent]) material.dispose();
      rubberGrain.dispose();
      environment.dispose();
      tread.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [turns, drawRef, ready]);
  return <div className="wheel-model" ref={host} />;
}
