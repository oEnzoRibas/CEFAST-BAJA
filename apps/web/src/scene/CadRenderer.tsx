import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { useEffect, useRef, useState } from "react";
import {
  ACESFilmicToneMapping,
  Box3,
  Fog,
  PMREMGenerator,
  SRGBColorSpace,
  MeshStandardMaterial,
  PCFShadowMap,
  Color,
  DirectionalLight,
  HemisphereLight,
  LoadingManager,
  Mesh,
  PerspectiveCamera,
  Scene,
  Spherical,
  Vector3,
  WebGLRenderer,
} from "three";
import { disposeModel } from "./dispose";
import { createDirtGround } from "./DirtGround";
import type { Object3D } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";

import type { ModelManifest } from "./modelManifest";

type Approved = Extract<ModelManifest, { status: "approved" }>;

export default function CadRenderer({
  model,
  onReady,
}: {
  model: Approved;
  onReady: (ready: boolean) => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      const frame = requestAnimationFrame(() => setState("error"));
      return () => cancelAnimationFrame(frame);
    }

    const scene = new Scene();
    scene.background = new Color("#6c6961");
    scene.fog = new Fog(0x6c6961, 4, 15);
    const camera = new PerspectiveCamera(42, 1, 0.01, 300);
    scene.add(new HemisphereLight(0xe4ebff, 0x8c6243, 0.85));
    const key = new DirectionalLight(0xffe1bb, 2.75);
    key.position.set(-3, 6, 4);
    const rim = new DirectionalLight(0xcbd9ff, 0.75);
    rim.position.set(2, 4, -4);
    scene.add(key, rim);
    const room = new RoomEnvironment();
    const pmrem = new PMREMGenerator(renderer);
    const environment = pmrem.fromScene(room, 0.08, 0.1, 100, { size: 128 });
    pmrem.dispose();
    room.dispose();
    scene.environment = environment.texture;
    scene.environmentIntensity = 0.5;
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    Object.assign(key.shadow.camera, {
      left: -3,
      right: 3,
      top: 3,
      bottom: -3,
      near: 0.1,
      far: 15,
    });
    key.shadow.bias = -0.00025;
    key.shadow.normalBias = 0.008;
    renderer.domElement.tabIndex = 0;
    renderer.domElement.setAttribute(
      "aria-label",
      "Modelo 3D do Baja. Arraste para girar ou use as setas do teclado.",
    );
    element.appendChild(renderer.domElement);

    const controller = new AbortController();
    let assembly: Object3D | undefined;
    let visible = false;
    let disposed = false;
    let contextLost = false;
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.minPolarAngle = 0.35;
    controls.maxPolarAngle = Math.PI / 2 - 0.03;
    controls.rotateSpeed = 0.8;
    // Keep vertical touch gestures available to the page.
    renderer.domElement.style.touchAction = "pan-y";
    renderer.domElement.style.removeProperty("cursor");
    const offset = new Vector3();
    const angle = new Spherical();
    const initialDirection = new Vector3(1, 0.48, 0.92).normalize();
    let radius = 0;
    let frame = 0;
    let timer = 0;
    let lastRender = -Infinity;
    let renderCost = 0;

    function fitCamera() {
      if (!radius) return;
      const vertical = (camera.fov * Math.PI) / 360;
      const horizontal = Math.atan(Math.tan(vertical) * camera.aspect);
      offset.copy(camera.position).sub(controls.target);
      if (!offset.lengthSq()) offset.copy(initialDirection);
      offset.setLength((radius / Math.sin(Math.min(vertical, horizontal))) * 1.08);
      camera.position.copy(controls.target).add(offset);
      controls.update();
    }

    const render = () => {
      frame = 0;
      if (!assembly || !visible || disposed || contextLost || document.hidden) return;
      const started = performance.now();
      renderer.render(scene, camera);
      renderCost = performance.now() - started;
      lastRender = performance.now();
      element.dataset.frames = String(Number(element.dataset.frames ?? 0) + 1);
    };
    const draw = () => {
      if (frame || timer || !visible || document.hidden || disposed) return;
      // Bound rendering work during rotation; the callback consumes the latest pose.
      const delay = Math.max(
        0,
        Math.max(16, Math.min(100, renderCost * 1.35)) - (performance.now() - lastRender),
      );
      timer = window.setTimeout(() => {
        timer = 0;
        frame = requestAnimationFrame(render);
      }, delay);
    };
    const ground = createDirtGround(draw);
    scene.add(ground.floor);
    const visibility = () => {
      if (document.hidden) {
        clearTimeout(timer);
        timer = 0;
        cancelAnimationFrame(frame);
        frame = 0;
      } else draw();
    };
    document.addEventListener("visibilitychange", visibility);
    controls.addEventListener("change", draw);
    const rotateWithKeys = (event: KeyboardEvent) => {
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key))
        return;
      event.preventDefault();
      angle.setFromVector3(offset.copy(camera.position).sub(controls.target));
      if (event.key === "ArrowLeft") angle.theta -= 0.16;
      if (event.key === "ArrowRight") angle.theta += 0.16;
      if (event.key === "ArrowUp") angle.phi -= 0.12;
      if (event.key === "ArrowDown") angle.phi += 0.12;
      angle.phi = Math.max(
        controls.minPolarAngle,
        Math.min(controls.maxPolarAngle, angle.phi),
      );
      camera.position.copy(controls.target).add(offset.setFromSpherical(angle));
      controls.update();
      draw();
    };
    renderer.domElement.addEventListener("keydown", rotateWithKeys);

    const resize = new ResizeObserver(() => {
      const { clientWidth, clientHeight } = element;
      if (!clientWidth || !clientHeight) return;
      renderer.setPixelRatio(
        Math.min(devicePixelRatio, 1, 1100 / Math.max(clientWidth, clientHeight)),
      );
      renderer.setSize(clientWidth, clientHeight, false);
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
      fitCamera();
      draw();
    });
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) {
        clearTimeout(timer);
        timer = 0;
        cancelAnimationFrame(frame);
        frame = 0;
      }
      draw();
    });
    resize.observe(element);
    intersection.observe(element);
    const loseContext = (event: Event) => {
      event.preventDefault();
      contextLost = true;
      setState("error");
      onReady(false);
    };
    renderer.domElement.addEventListener("webglcontextlost", loseContext);

    const url = new URL(model.url, location.origin);
    const manager = new LoadingManager();
    manager.setURLModifier((resource) => {
      const asset = new URL(resource, url);
      if (
        asset.protocol === "blob:" ||
        asset.protocol === "data:" ||
        asset.origin === url.origin
      )
        return asset.href;
      throw new Error("External model resource origin");
    });
    const loader = new GLTFLoader(manager).setMeshoptDecoder(MeshoptDecoder);
    fetch(url, { signal: controller.signal, credentials: "omit" })
      .then((response) => {
        if (!response.ok) throw new Error("Model download failed");
        return response.arrayBuffer();
      })
      .then((buffer) => loader.parseAsync(buffer, new URL(".", url).href))
      .then(({ scene: group }) => {
        if (disposed || contextLost) {
          disposeModel(group);
          return;
        }
        group.rotation.x += model.displayRotationX ?? 0;
        assembly = group;
        scene.add(group);
        group.updateMatrixWorld(true);
        const bounds = new Box3().setFromObject(group);
        bounds.getCenter(ground.floor.position).y = bounds.min.y - 0.006;
        bounds.getCenter(controls.target);
        radius = bounds.getSize(offset).length() / 2;
        camera.position.copy(controls.target).add(initialDirection);
        fitCamera();
        const tuned = new Set<MeshStandardMaterial>();
        group.traverse((node) => {
          node.matrixAutoUpdate = false;
          if (!(node instanceof Mesh)) return;
          node.castShadow = true;
          node.receiveShadow = true;
          for (const material of Array.isArray(node.material)
            ? node.material
            : [node.material]) {
            if (!(material instanceof MeshStandardMaterial) || tuned.has(material))
              continue;
            // Preserve the source palette and keep dark tire surfaces matte.
            const dark = material.color.r + material.color.g + material.color.b < 0.28;
            material.metalness = dark ? 0 : 0.24;
            material.roughness = dark ? 0.86 : 0.46;
            tuned.add(material);
          }
        });
        renderer.shadowMap.needsUpdate = true;

        onReady(true);
        draw();
        setState("ready");
      })
      .catch(() => {
        if (!disposed) {
          setState("error");
          onReady(false);
        }
      });

    return () => {
      disposed = true;
      controller.abort();
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", visibility);
      renderer.domElement.removeEventListener("keydown", rotateWithKeys);
      resize.disconnect();
      intersection.disconnect();
      renderer.domElement.removeEventListener("webglcontextlost", loseContext);
      if (assembly) disposeModel(assembly);
      ground.dispose();
      environment.dispose();
      key.shadow.dispose();
      controls.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [model, onReady]);

  return (
    <div className="cad-renderer" data-ready={state === "ready"}>
      <div className="cad-canvas" ref={host} />
      <span className="visually-hidden" role="status">
        {state === "error"
          ? "Visualização 3D indisponível. Render oficial disponível."
          : state === "loading"
            ? "Carregando modelo do Baja."
            : ""}
      </span>
    </div>
  );
}
