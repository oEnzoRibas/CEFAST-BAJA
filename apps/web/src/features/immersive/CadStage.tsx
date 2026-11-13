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
  Texture,
  Vector3,
  WebGLRenderer,
} from "three";
import type { Material, Object3D } from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import subsystems from "../../vehicle-assets/shared/subsystem-config.json";
import type { ModelManifest } from "./modelManifest";

type Approved = Extract<ModelManifest, { status: "approved" }>;

function disposeModel(model: Object3D) {
  const geometries = new Set<Mesh["geometry"]>();
  const materials = new Set<Material>();
  const textures = new Set<Texture>();
  const images = new Set<ImageBitmap>();
  model.traverse((node) => {
    if (node instanceof Mesh) {
      geometries.add(node.geometry);
      for (const material of Array.isArray(node.material)
        ? node.material
        : [node.material])
        materials.add(material);
    }
  });
  for (const geometry of geometries) geometry.dispose();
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
  onReady,
  progress,
  renderFrameRef,
}: {
  model: Approved;
  onReady: (ready: boolean) => void;
  progress: RefObject<number>;
  renderFrameRef: RefObject<(() => void) | null>;
}) {
  const [mode, setMode] = useState<"studio" | "technical">("studio");
  const modeRef = useRef<((technical: boolean) => void) | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [available, setAvailable] = useState<string[]>([]);
  const selectionRef = useRef<((id: string | null) => void) | null>(null);
  const host = useRef<HTMLDivElement>(null);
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
      camera.position
        .set(...start.position)
        .lerp(nextPosition.set(...end.position), fraction);
      target.set(...start.target).lerp(nextTarget.set(...end.target), fraction);
      if (focus) {
        camera.position.copy(focus.position);
        target.copy(focus.target);
      }
      camera.lookAt(target);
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
      .then((response) => {
        if (!response.ok) throw new Error("Model download failed");
        return response.arrayBuffer();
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
        setAvailable([...mapped.keys()]);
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
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [model, onReady, progress, renderFrameRef]);

  return (
    <div className="cad-overlay" data-ready={state === "ready"}>
      <div className="cad-canvas" ref={host} />
      {state === "ready" && (
        <>
          <div
            className="studio-modes"
            role="group"
            aria-label="Ambiente de visualização"
          >
            <span>VISUALIZAÇÃO</span>
            <button
              type="button"
              aria-pressed={mode === "studio"}
              onClick={() => {
                setMode("studio");
                modeRef.current?.(false);
              }}
            >
              01 Estúdio
            </button>
            <button
              type="button"
              aria-pressed={mode === "technical"}
              onClick={() => {
                setMode("technical");
                modeRef.current?.(true);
              }}
            >
              02 Técnica
            </button>
            <a href="#terreno">03 Terreno ↗</a>
          </div>
          <details className="cad-explorer">
            <summary>
              Explorar engenharia <span aria-hidden="true">＋</span>
            </summary>
            <div className="engineering-console">
              <p className="console-label">INSPEÇÃO / ASSEMBLY_3 v3</p>
              <div className="cad-options" role="group" aria-label="Selecionar conjunto">
                <button
                  type="button"
                  aria-pressed={selected === null}
                  onClick={() => {
                    setSelected(null);
                    selectionRef.current?.(null);
                  }}
                >
                  Carro completo <span>↗</span>
                </button>
                {subsystems.map((system, index) => (
                  <button
                    type="button"
                    key={system.id}
                    aria-pressed={selected === system.id}
                    onClick={() => {
                      setSelected(system.id);
                      selectionRef.current?.(system.id);
                    }}
                  >
                    <span>0{index + 1}</span> {system.name}
                    <span>↗</span>
                  </button>
                ))}
              </div>
              {selected && (
                <div className="cad-detail" role="status">
                  <strong>
                    {subsystems.find((system) => system.id === selected)?.name}
                  </strong>
                  <span>
                    {subsystems.find((system) => system.id === selected)?.description}
                  </span>
                  <small>
                    {available.includes(selected)
                      ? "Destaque parcial: cubos e mangas de eixo identificados no CAD."
                      : "Identificação das peças em revisão. Exibindo o carro completo."}
                  </small>
                </div>
              )}
            </div>
          </details>
        </>
      )}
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
