import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { createConceptModel } from "./conceptModel";

const views = {
  Perspectiva: [5, 3, 6],
  Frente: [0, 1.7, 7],
  Lateral: [7, 1.7, 0],
} as const;

type CameraAction = keyof typeof views | "Aproximar" | "Afastar";

export default function VehicleViewer() {
  const host = useRef<HTMLDivElement>(null);
  const change = useRef<(action: CameraAction) => void>(undefined);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const element = host.current;
    if (!element || failed) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true });
    } catch {
      const frame = requestAnimationFrame(() => setFailed(true));
      return () => cancelAnimationFrame(frame);
    }
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#071c32");
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 80);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.minDistance = 3;
    controls.maxDistance = 12;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.target.set(0, 0.85, 0);
    const model = createConceptModel();
    scene.add(model, new THREE.HemisphereLight(0xffffff, 0x5a758d, 2.7));
    const light = new THREE.DirectionalLight(0xffffff, 3);
    light.position.set(3, 6, 4);
    scene.add(light);
    const grid = new THREE.GridHelper(14, 28, 0x396384, 0x224765);
    scene.add(grid);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.domElement.setAttribute("aria-hidden", "true");
    element.append(renderer.domElement);

    const render = () => renderer.render(scene, camera);
    const resize = () => {
      const { clientWidth, clientHeight } = element;
      if (!clientWidth || !clientHeight) return;
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(clientWidth, clientHeight, false);
      render();
    };
    const contextLost = (event: Event) => {
      event.preventDefault();
      setFailed(true);
    };
    renderer.domElement.addEventListener("webglcontextlost", contextLost);
    controls.addEventListener("change", render);
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    change.current = (action) => {
      if (action === "Aproximar" || action === "Afastar") {
        const offset = camera.position.clone().sub(controls.target);
        offset.setLength(
          THREE.MathUtils.clamp(
            offset.length() * (action === "Aproximar" ? 0.8 : 1.25),
            controls.minDistance,
            controls.maxDistance,
          ),
        );
        camera.position.copy(controls.target).add(offset);
      } else {
        const [x, y, z] = views[action];
        camera.position.set(x, y, z);
      }
      controls.update();
      render();
    };
    change.current("Perspectiva");
    resize();
    return () => {
      change.current = undefined;
      observer.disconnect();
      renderer.domElement.removeEventListener("webglcontextlost", contextLost);
      controls.dispose();
      scene.traverse((object) => {
        if (
          object instanceof THREE.Mesh ||
          object instanceof THREE.LineSegments
        ) {
          object.geometry.dispose();
          for (const material of Array.isArray(object.material)
            ? object.material
            : [object.material])
            material.dispose();
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [failed]);

  if (failed)
    return (
      <p role="status">
        Este dispositivo não conseguiu abrir o modelo 3D. As imagens da galeria
        continuam disponíveis.
      </p>
    );
  return (
    <div className="vehicle-viewer">
      <div className="viewer-canvas" ref={host} />
      <div
        className="gallery-controls"
        role="group"
        aria-label="Câmera do modelo 3D"
      >
        {(
          ["Perspectiva", "Frente", "Lateral", "Aproximar", "Afastar"] as const
        ).map((action) => (
          <button
            key={action}
            type="button"
            onClick={() => change.current?.(action)}
          >
            {action}
          </button>
        ))}
      </div>
    </div>
  );
}
