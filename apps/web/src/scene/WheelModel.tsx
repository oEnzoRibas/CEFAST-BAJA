import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import {
  ACESFilmicToneMapping,
  BoxGeometry,
  CylinderGeometry,
  DirectionalLight,
  Group,
  HemisphereLight,
  InstancedMesh,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  PerspectiveCamera,
  Scene,
  TorusGeometry,
  WebGLRenderer,
} from "three";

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
    camera.position.set(2, 1.15, 6);
    camera.lookAt(0, 0, 0);
    const key = new DirectionalLight(0xffecd3, 3);
    key.position.set(-3, 4, 4);
    const rim = new DirectionalLight(0xaabce5, 3.8);
    rim.position.set(3, -1, -1);
    scene.add(key, rim, new HemisphereLight(0xe8e5e0, 0x92949e, 2.5));
    const wheel = new Group();
    scene.add(wheel);
    const rubber = new MeshStandardMaterial({ color: 0x343637, roughness: 0.92 });
    const steel = new MeshStandardMaterial({
      color: 0xaeb6be,
      metalness: 0.38,
      roughness: 0.32,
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
    const spokeGeometry = new BoxGeometry(0.43, 0.098, 0.05);
    for (let index = 0; index < 6; index++) {
      const angle = (index * Math.PI) / 3;
      const spoke = new Mesh(spokeGeometry, steel);
      spoke.position.set(Math.cos(angle) * 0.43, Math.sin(angle) * 0.43, 0.27);
      spoke.rotation.z = angle;
      wheel.add(spoke);
    }
    const tread = new InstancedMesh(new BoxGeometry(0.16, 0.095, 0.18), rubber, 72);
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
      tread.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [turns, drawRef, ready]);
  return <div className="wheel-model" ref={host} />;
}
