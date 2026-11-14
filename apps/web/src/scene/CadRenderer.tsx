import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import {
  ACESFilmicToneMapping,
  Box3,
  Fog,
  PlaneGeometry,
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
  Vector3,
  WebGLRenderer,
} from "three";
import { disposeModel } from "./dispose";
import type { Material, Object3D } from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";

import type { ModelManifest } from "./modelManifest";

type Approved = Extract<ModelManifest, { status: "approved" }>;

export default function CadRenderer({
  interactive,
  model,
  actionsRef,
  onReady,
  progress,
  renderFrameRef,
}: {
  interactive: boolean;
  model: Approved;
  actionsRef: RefObject<{
    select: (id: string | null) => void;
    technical: (value: boolean) => void;
    translucent: (value: boolean) => void;
    isolate: (value: boolean) => void;
    separate: (value: boolean) => void;
    orbit: (value: boolean) => void;
  } | null>;
  onReady: (ready: boolean) => void;
  progress: RefObject<number>;
  renderFrameRef: RefObject<(() => void) | null>;
}) {
  const modeRef = useRef<((technical: boolean) => void) | null>(null);
  const selectionRef = useRef<((id: string | null) => void) | null>(null);
  const host = useRef<HTMLDivElement>(null);
  const [download, setDownload] = useState<number | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
      });
    } catch {
      const frame = requestAnimationFrame(() => setState("error"));
      return () => cancelAnimationFrame(frame);
    }

    const scene = new Scene();
    scene.background = new Color("#101112");
    scene.fog = new Fog(0x101112, 8, 22);
    const camera = new PerspectiveCamera(42, 1, 0.01, 300);
    scene.add(new HemisphereLight(0xf0f7ff, 0x161617, 0.8));
    const key = new DirectionalLight(0xffeee0, 3.5);
    key.position.set(4, 6, 3);
    const rim = new DirectionalLight(0xb8d2ff, 3);
    rim.position.set(-3, 2, -4);
    const fill = new DirectionalLight(0xc6e4ff, 1.5);
    fill.position.set(-4, 3, 4);
    scene.add(key, fill, rim);
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    renderer.outputColorSpace = SRGBColorSpace;
    const environmentGenerator = new PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const environment = environmentGenerator.fromScene(room, 0.04);
    room.dispose();
    environmentGenerator.dispose();
    scene.environment = environment.texture;
    scene.environmentIntensity = 0.65;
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
    key.shadow.bias = -0.0005;
    key.shadow.normalBias = 0.015;
    const floor = new Mesh(
      new PlaneGeometry(200, 200),
      new MeshStandardMaterial({
        color: 0x030303,
        roughness: 0.9,
        metalness: 0.05,
        envMapIntensity: 0.08,
      }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);
    renderer.domElement.setAttribute("aria-hidden", "true");
    element.appendChild(renderer.domElement);

    const controller = new AbortController();
    let assembly: Object3D | undefined;
    let visible = false;
    let disposed = false;
    let contextLost = false;
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enabled = interactive;
    if (!interactive) renderer.domElement.style.touchAction = "auto";
    if (controls) {
      controls.enablePan = false;
      controls.enableZoom = false;
      controls.minPolarAngle = 0.25;
      controls.maxPolarAngle = Math.PI / 2;
      controls.rotateSpeed = 0.6;
    }
    let manualCamera = false;
    let lastPose = -1;
    let lastFocus: typeof focus | undefined;
    let frame = 0;
    let timer = 0;
    let lastRender = -Infinity;
    let renderCost = 0;
    let manualSelection = false;
    let automaticHighlight = false;
    let focus: { position: Vector3; target: Vector3 } | null = null;
    const mapped = new Map<string, Mesh[]>();
    const originals = new Map<MeshStandardMaterial, { color: Color; emissive: Color }>();
    const target = new Vector3();
    const nextPosition = new Vector3();
    const nextTarget = new Vector3();

    const render = () => {
      frame = 0;
      if (!assembly || !visible || disposed || contextLost || document.hidden) return;
      const highlight = progress.current > 0.78;
      if (!manualSelection && highlight !== automaticHighlight) {
        automaticHighlight = highlight;
        for (const mesh of mapped.get("suspension-steering") ?? []) {
          for (const material of Array.isArray(mesh.material)
            ? mesh.material
            : [mesh.material]) {
            if (!(material instanceof MeshStandardMaterial)) continue;
            const original = originals.get(material);
            if (original)
              material.emissive.copy(highlight ? new Color(0x205676) : original.emissive);
          }
        }
      }
      const segment = Math.min(1, Math.floor(progress.current * 2));
      const fraction = progress.current * 2 - segment;
      const start = model.camera[segment];
      const end = model.camera[segment + 1];
      if (lastFocus !== focus || (!manualCamera && lastPose !== progress.current)) {
        camera.position
          .set(...start.position)
          .lerp(nextPosition.set(...end.position), fraction);
        target.set(...start.target).lerp(nextTarget.set(...end.target), fraction);
        if (focus) {
          camera.position.copy(focus.position);
          target.copy(focus.target);
        }
        camera.lookAt(target);
        controls?.target.copy(target);
        lastPose = progress.current;
        lastFocus = focus;
      }
      const started = performance.now();
      renderer.render(scene, camera);
      renderCost = performance.now() - started;
      lastRender = performance.now();
      element.dataset.frames = String(Number(element.dataset.frames ?? 0) + 1);
      element.dataset.drawCalls = String(renderer.info.render.calls);
      element.dataset.renderCpuMs = renderCost.toFixed(2);
      element.dataset.pixels = String(
        renderer.domElement.width * renderer.domElement.height,
      );
      element.dataset.triangles = String(renderer.info.render.triangles);
    };
    const draw = () => {
      if (frame || timer || !visible || document.hidden || disposed) return;
      // Bound rendering work during scroll; the callback consumes the latest pose.
      const delay = Math.max(
        0,
        Math.max(32, Math.min(100, renderCost)) - (performance.now() - lastRender),
      );
      timer = window.setTimeout(() => {
        timer = 0;
        frame = requestAnimationFrame(render);
      }, delay);
    };
    const visibility = () => {
      if (document.hidden) {
        clearTimeout(timer);
        timer = 0;
        cancelAnimationFrame(frame);
        frame = 0;
      } else draw();
    };
    document.addEventListener("visibilitychange", visibility);
    selectionRef.current = (id) => {
      manualSelection = id !== null;
      automaticHighlight = false;
      const meshes = id ? mapped.get(id) : undefined;
      focus = null;
      const selectedMeshes = new Set(meshes);
      if (meshes?.length) {
        const bounds = new Box3();
        for (const mesh of meshes) bounds.expandByObject(mesh);
        const center = bounds.getCenter(new Vector3());
        const distance = Math.max(
          2.5,
          (bounds.getSize(new Vector3()).length() /
            (2 * Math.tan((camera.fov * Math.PI) / 360))) *
            1.35,
        );
        focus = {
          target: center,
          position: center
            .clone()
            .add(new Vector3(1, 0.7, 1).normalize().multiplyScalar(distance)),
        };
      }
      assembly?.traverse((node) => {
        if (!(node instanceof Mesh)) return;
        for (const material of Array.isArray(node.material)
          ? node.material
          : [node.material]) {
          if (!(material instanceof MeshStandardMaterial)) continue;
          const original = originals.get(material);
          if (!original) continue;
          material.color.copy(original.color);
          material.emissive.copy(original.emissive);
          material.depthTest = true;
          node.renderOrder = 0;
          if (meshes?.length) {
            if (selectedMeshes.has(node)) {
              material.emissive.setHex(0x398dc1);
              material.depthTest = false;
              node.renderOrder = 2;
            } else material.color.multiplyScalar(0.22);
          }
        }
      });
      draw();
    };
    modeRef.current = (technical) => {
      scene.background = new Color(technical ? "#18232c" : "#101112");
      scene.fog = new Fog(technical ? 0x18232c : 0x101112, 8, 22);
      scene.environmentIntensity = technical ? 0.95 : 0.65;
      assembly?.traverse((node) => {
        if (!(node instanceof Mesh)) return;
        for (const material of Array.isArray(node.material)
          ? node.material
          : [node.material])
          if (material instanceof MeshStandardMaterial) material.wireframe = technical;
      });
      draw();
    };
    controls?.addEventListener("change", draw);
    const restPositions = new Map<Mesh, Vector3>();
    actionsRef.current = {
      orbit: (value) => {
        controls.enabled = value;
        manualCamera = value;
        renderer.domElement.style.touchAction = value ? "none" : "auto";
        if (!value) lastPose = -1;
        draw();
      },
      separate: (value) => {
        for (const mesh of mapped.get("suspension-steering") ?? []) {
          const parent = mesh.parent;
          if (!parent) continue;
          const rest = restPositions.get(mesh) ?? mesh.position.clone();
          restPositions.set(mesh, rest);
          mesh.position.copy(rest);
          if (value) {
            const origin = parent.localToWorld(rest.clone());
            const offset = origin
              .clone()
              .add(new Vector3(origin.x < 0 ? -0.24 : 0.24, 0.1, 0));
            mesh.position.copy(parent.worldToLocal(offset));
          }
          mesh.updateMatrix();
        }
        renderer.shadowMap.needsUpdate = true;
        draw();
      },
      translucent: (value) => {
        const selected = new Set(mapped.get("suspension-steering") ?? []);
        assembly?.traverse((node) => {
          if (!(node instanceof Mesh) || selected.has(node)) return;
          for (const material of Array.isArray(node.material)
            ? node.material
            : [node.material]) {
            material.transparent = value;
            material.opacity = value ? 0.24 : 1;
            material.depthWrite = !value;
          }
        });
        draw();
      },
      isolate: (value) => {
        const selected = new Set(mapped.get("suspension-steering") ?? []);
        assembly?.traverse((node) => {
          if (node instanceof Mesh) node.visible = !value || selected.has(node);
        });
        renderer.shadowMap.needsUpdate = true;
        draw();
      },
      select: (id) => selectionRef.current?.(id),
      technical: (value) => modeRef.current?.(value),
    };
    renderFrameRef.current = draw;

    const resize = new ResizeObserver(() => {
      const { clientWidth, clientHeight } = element;
      if (!clientWidth || !clientHeight) return;
      renderer.setPixelRatio(
        Math.min(devicePixelRatio, 1, 1100 / Math.max(clientWidth, clientHeight)),
      );
      renderer.setSize(clientWidth, clientHeight, false);
      camera.aspect = clientWidth / clientHeight;
      camera.fov = clientWidth < 600 ? 56 : camera.aspect < 1.5 ? 48 : 42;
      camera.setViewOffset(
        clientWidth,
        clientHeight,
        0,
        -clientHeight * (clientWidth < 600 ? 0.11 : 0.06),
        clientWidth,
        clientHeight,
      );
      camera.updateProjectionMatrix();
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
      .then(async (response) => {
        if (!response.ok) throw new Error("Model download failed");
        const size = Number(response.headers.get("content-length"));
        if (!response.body || !size || response.headers.has("content-encoding"))
          return response.arrayBuffer();
        const reader = response.body.getReader();
        const chunks: Uint8Array[] = [];
        let received = 0;
        let lastPercent = -1;
        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            chunks.push(value);
            received += value.byteLength;
            const percent = Math.min(100, Math.floor((received / size) * 10) * 10);
            if (percent !== lastPercent && !disposed) setDownload(percent);
            lastPercent = percent;
          }
        } finally {
          reader.releaseLock();
        }
        const bytes = new Uint8Array(received);
        let offset = 0;
        for (const chunk of chunks) {
          bytes.set(chunk, offset);
          offset += chunk.byteLength;
        }
        return bytes.buffer;
      })
      .then((buffer) => loader.parseAsync(buffer, new URL(".", url).href))
      .then(({ scene: group, parser }) => {
        if (disposed || contextLost) {
          disposeModel(group);
          return;
        }
        group.rotation.x += model.displayRotationX ?? 0;
        assembly = group;
        scene.add(group);
        group.updateMatrixWorld(true);
        const bounds = new Box3().setFromObject(group);
        floor.position.y = bounds.min.y - 0.006;
        group.traverse((node) => {
          node.matrixAutoUpdate = false;
          if (!(node instanceof Mesh)) return;
          node.castShadow = true;
          node.receiveShadow = true;
          const old = Array.isArray(node.material) ? node.material : [node.material];
          const copies = old.map((material) => {
            const copy = material.clone();
            if (copy instanceof MeshStandardMaterial) {
              // CAD colors are retained. These are presentation values, not physical claims.
              copy.metalness = 0.25;
              copy.roughness = 0.48;
              originals.set(copy, {
                color: copy.color.clone(),
                emissive: copy.emissive.clone(),
              });
            }
            return copy;
          });
          node.material = Array.isArray(node.material) ? copies : copies[0];
          // Resolve glTF indices, not sanitized Three.js names or fuzzy string matches.
          let owner: Object3D | null = node;
          let index: number | undefined;
          while (owner && index === undefined) {
            index = parser.associations.get(owner)?.nodes;
            owner = owner.parent;
          }
          for (const component of model.components) {
            if (
              component.subsystem &&
              component.nodeIndex === index &&
              index !== undefined &&
              parser.json.nodes[index]?.name === component.node
            ) {
              const list = mapped.get(component.subsystem) ?? [];
              list.push(node);
              mapped.set(component.subsystem, list);
            }
          }
        });
        // Source materials are no longer attached after per-mesh cloning.
        // glTF dependency retrieval retains the originals even after meshes are replaced.
        void parser
          .getDependencies("material")
          .then((materials: Material[]) =>
            materials.forEach((material) => material.dispose()),
          );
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
      actionsRef.current = null;
      selectionRef.current = null;
      modeRef.current = null;
      scene.environment = null;
      environment.dispose();
      originals.clear();
      mapped.clear();
      renderFrameRef.current = null;
      resize.disconnect();
      intersection.disconnect();
      renderer.domElement.removeEventListener("webglcontextlost", loseContext);
      if (assembly) disposeModel(assembly);
      disposeModel(floor);
      key.shadow.dispose();
      controls?.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [interactive, model, onReady, progress, renderFrameRef, actionsRef]);

  return (
    <div className="cad-renderer" data-ready={state === "ready"}>
      <div className="cad-canvas" ref={host} />
      {state !== "ready" && (
        <p className="scene-status" role="status">
          {state === "loading"
            ? download === null || download === 100
              ? "Preparando a montagem…"
              : `Carregando CAD: ${download}%`
            : "Visualização 3D indisponível. A imagem oficial permanece disponível."}
        </p>
      )}
    </div>
  );
}
