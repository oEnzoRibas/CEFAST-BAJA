import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import {
  Color,
  DirectionalLight,
  HemisphereLight,
  LoadingManager,
  Mesh,
  PerspectiveCamera,
  Scene,
  Texture,
  Vector3,
  WebGLRenderer,
} from "three";
import type { Material, Object3D } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import type { ModelManifest } from "./modelManifest";

type Approved = Extract<ModelManifest, { status: "approved" }>;

function disposeModel(model: Object3D) {
  const materials = new Set<Material>();
  const textures = new Set<Texture>();
  const images = new Set<ImageBitmap>();
  model.traverse((node) => {
    if (node instanceof Mesh) {
      node.geometry.dispose();
      for (const material of Array.isArray(node.material)
        ? node.material
        : [node.material])
        materials.add(material);
    }
  });
  for (const material of materials) {
    for (const value of Object.values(material))
      if (value instanceof Texture) textures.add(value);
    material.dispose();
  }
  for (const texture of textures) {
    const image = texture.source.data;
    if (typeof ImageBitmap !== "undefined" && image instanceof ImageBitmap)
      images.add(image);
    texture.dispose();
  }
  for (const image of images) image.close();
}

export default function CadStage({
  model,
  progress,
  renderFrameRef,
}: {
  model: Approved;
  progress: RefObject<number>;
  renderFrameRef: RefObject<(() => void) | null>;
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
    scene.background = new Color("#071c32");
    const camera = new PerspectiveCamera(37, 1, 0.01, 300);
    scene.add(new HemisphereLight(0xf0f7ff, 0x8ca1bd, 2.8));
    const key = new DirectionalLight(0xffeee0, 3.4);
    key.position.set(4, 6, 3);
    const rim = new DirectionalLight(0x9fc6ff, 2);
    rim.position.set(-3, 2, -4);
    scene.add(key, rim);
    renderer.domElement.setAttribute("aria-hidden", "true");
    element.appendChild(renderer.domElement);

    const controller = new AbortController();
    let assembly: Object3D | undefined;
    let visible = false;
    let disposed = false;
    let contextLost = false;
    const target = new Vector3();
    const nextPosition = new Vector3();
    const nextTarget = new Vector3();

    const draw = () => {
      if (!assembly || !visible || disposed || contextLost) return;
      const segment = Math.min(1, Math.floor(progress.current * 2));
      const fraction = progress.current * 2 - segment;
      const start = model.camera[segment];
      const end = model.camera[segment + 1];
      camera.position
        .set(...start.position)
        .lerp(nextPosition.set(...end.position), fraction);
      target.set(...start.target).lerp(nextTarget.set(...end.target), fraction);
      camera.lookAt(target);
      renderer.render(scene, camera);
    };
    renderFrameRef.current = draw;

    const resize = new ResizeObserver(() => {
      const { clientWidth, clientHeight } = element;
      if (!clientWidth || !clientHeight) return;
      renderer.setPixelRatio(
        Math.min(
          devicePixelRatio,
          1.5,
          1600 / Math.max(clientWidth, clientHeight),
        ),
      );
      renderer.setSize(clientWidth, clientHeight, false);
      camera.aspect = clientWidth / clientHeight;
      camera.fov = camera.aspect < 1.5 ? 48 : 37;
      if (clientWidth > 760) {
        camera.setViewOffset(
          clientWidth,
          clientHeight,
          -clientWidth * 0.2,
          0,
          clientWidth,
          clientHeight,
        );
      } else {
        camera.clearViewOffset();
      }
      camera.updateProjectionMatrix();
      draw();
    });
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      draw();
    });
    resize.observe(element);
    intersection.observe(element);
    const loseContext = (event: Event) => {
      event.preventDefault();
      contextLost = true;
      setState("error");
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
        draw();
        setState("ready");
      })
      .catch(() => {
        if (!disposed) setState("error");
      });

    return () => {
      disposed = true;
      controller.abort();
      renderFrameRef.current = null;
      resize.disconnect();
      intersection.disconnect();
      renderer.domElement.removeEventListener("webglcontextlost", loseContext);
      if (assembly) disposeModel(assembly);
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [model, progress, renderFrameRef]);

  return (
    <div className="cad-overlay" data-ready={state === "ready"}>
      <div className="cad-canvas" ref={host} />
      {state !== "ready" && (
        <p role="status">
          {state === "loading"
            ? "Carregando modelo 3D…"
            : "O modelo 3D não pôde ser exibido. O render continua disponível."}
        </p>
      )}
    </div>
  );
}
