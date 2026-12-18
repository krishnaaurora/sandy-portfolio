import { useEffect, useRef } from "react";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

function computer() {
  const group = new T.Group();
  const plastic = (color: number, roughness = 0.45) =>
    new T.MeshStandardMaterial({ color, roughness });
  const yellow = plastic(0xffb40b),
    edge = plastic(0xe77707),
    trim = plastic(0x7d370b),
    dark = plastic(0x19132c),
    cream = plastic(0xffefd1);
  function box(
    w: number,
    h: number,
    d: number,
    r: number,
    mat: T.Material,
    x: number,
    y: number,
    z: number,
  ) {
    const m = new T.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), mat);
    m.position.set(x, y, z);
    group.add(m);
    return m;
  }
  // Separate molded shell, seam, raised front panel and inset display.
  box(2.85, 3.08, 1.75, 0.24, yellow, 0, 0, -0.25);
  box(2.86, 3.08, 0.12, 0.055, trim, 0, 0, 0.47);
  box(2.98, 3.18, 0.51, 0.18, yellow, 0, 0, 0.76);
  box(2.6, 2.06, 0.18, 0.09, edge, 0, 0.32, 0.986);
  box(2.49, 1.96, 0.19, 0.095, trim, 0, 0.32, 1.012);
  box(2.4, 1.89, 0.22, 0.108, dark, 0, 0.32, 1.035);
  box(2.65, 0.19, 1.65, 0.085, trim, 0, -1.59, 0.04);
  box(2.55, 0.14, 1.55, 0.065, dark, 0, -1.66, 0.04);
  for (let i = 0; i < 10; i++) {
    box(0.036, 0.43, 0.068, 0.017, trim, -1.419, -0.92, i * 0.12 - 0.83);
    box(0.036, 0.43, 0.068, 0.017, trim, 1.419, -0.92, i * 0.12 - 0.83);
  }
  for (let i = 0; i < 8; i++)
    box(0.045, 0.18, 0.042, 0.02, trim, -1.16 + i * 0.079, -1.08, 1.012);
  box(1.2, 0.155, 0.072, 0.036, edge, 0.5, -1, 1.01);
  box(1.14, 0.084, 0.055, 0.027, dark, 0.5, -1, 1.04);
  box(0.28, 0.085, 0.075, 0.03, cream, 0.93, -1.22, 1.035);
  box(0.103, 0.103, 0.05, 0.025, trim, 0.04, -1.22, 1.028);
  box(
    0.065,
    0.065,
    0.055,
    0.023,
    new T.MeshBasicMaterial({ color: 0xaaff57 }),
    0.04,
    -1.22,
    1.04,
  );
  return group;
}

// Project the live HTML onto the same plane as the CRT glass.
function projectGlass(
  glass: HTMLElement,
  group: T.Group,
  camera: T.PerspectiveCamera,
  w: number,
  h: number,
  width: number,
) {
  const plane = new T.Matrix4().set(
    2.24 / width,
    0,
    0,
    -1.12,
    0,
    -2.24 / width,
    0,
    1.175,
    0,
    0,
    1,
    1.148,
    0,
    0,
    0,
    1,
  );
  const viewport = new T.Matrix4().set(
    w / 2,
    0,
    0,
    w / 2,
    0,
    -h / 2,
    0,
    h / 2,
    0,
    0,
    1,
    0,
    0,
    0,
    0,
    1,
  );
  const m = viewport
    .multiply(camera.projectionMatrix)
    .multiply(camera.matrixWorldInverse)
    .multiply(group.matrixWorld)
    .multiply(plane);
  // Flatten depth for the browser compositor while retaining perspective.
  const a = m.elements;
  a[2] = a[6] = a[14] = 0;
  a[8] = a[9] = a[11] = 0;
  a[10] = 1;
  glass.style.transform = "matrix3d(" + a.join(",") + ")";
}

type Props = { opening: boolean; onEnter: () => void; onDone: () => void };

export default function Computer({ opening, onEnter, onDone }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const launched = useRef(0);
  useEffect(() => {
    if (!opening) return;
    launched.current = performance.now();
    const timer = setTimeout(
      onDone,
      matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1150,
    );
    return () => clearTimeout(timer);
  }, [opening, onDone]);
  useEffect(() => {
    const el = canvas.current!;
    const stage = el.parentElement!;
    const glass = stage.querySelector<HTMLElement>(".glass")!;
    const cursor = stage.querySelector<HTMLElement>(".pixelPointer")!;
    const button = stage.querySelector<HTMLButtonElement>(".computer")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const context =
      el.getContext("webgl2", { alpha: true, antialias: true }) ??
      el.getContext("webgl", { alpha: true, antialias: true });
    if (!context) {
      stage.classList.add("noGL", "ready");
      stage.style.setProperty("--arrive", "1");
      stage.style.setProperty("--power", "1");
      stage.style.setProperty("--on", "1");
      return;
    }
    let renderer: T.WebGLRenderer;
    try {
      renderer = new T.WebGLRenderer({ canvas: el, context, alpha: true });
    } catch {
      stage.classList.add("noGL", "ready");
      stage.style.setProperty("--arrive", "1");
      stage.style.setProperty("--power", "1");
      stage.style.setProperty("--on", "1");
      return;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(32, 1, 0.1, 120);
    const group = computer();
    const key = new T.DirectionalLight(0xfff5da, 3);
    key.position.set(-4, 5, 4);
    const rim = new T.DirectionalLight(0xffebad, 2);
    rim.position.set(2, 3, -4);
    scene.add(group, key, rim, new T.HemisphereLight(0xfffbed, 0xb29492, 1.85));
    const start = performance.now();
    let w = 1,
      h = 1,
      size = 1,
      frame = 0,
      x = 0.72,
      y = 0.69;
    let previousZ = -1;
    function resize() {
      previousZ = -1;
      w = stage.clientWidth;
      h = stage.clientHeight;
      size = button.offsetWidth;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }
    function pointer(e: PointerEvent) {
      x = e.clientX / w;
      y = e.clientY / h;
    }
    const clamp = (n: number) => Math.min(1, Math.max(0, n));
    const smooth = (n: number) => clamp(n) ** 2 * (3 - 2 * clamp(n));
    function render(now: number) {
      const age = (now - start) / 1000;
      const t = launched.current ? (now - launched.current) / 1000 : 0;
      const intro = reduced.matches || t > 0 ? 1 : smooth(age / 0.28);
      const turn = smooth(t / 0.55);
      const zoom = 1 - Math.pow(1 - clamp(t / 1.06), 3.85);
      const expand = smooth((t - 0.23) / 0.56);
      const width = Math.max(w, (h * 2.24) / 1.71);
      const focal = h / (2 * Math.tan((16 * Math.PI) / 180));
      const distance = (focal * 3.42) / size;
      const end = (2.24 * focal) / width;
      camera.position.z = 1.148 + end + (distance - end) * (1 - zoom);
      group.rotation.set(
        0.034 * (1 - turn),
        -0.38 * (1 - turn),
        -0.048 * (1 - turn),
      );
      group.position.y = -0.32 * turn;
      if (previousZ !== camera.position.z || (t > 0 && t < 0.6)) {
        renderer.render(scene, camera);
        previousZ = camera.position.z;
      }
      const small = Math.max(w * 0.6, Math.min(w, h * 0.64));
      const pageWidth = small + (width - small) * expand;
      const shrink = Math.min(1, ((w / h) * 1.71) / 2.24);
      const scale = 0.64 * shrink * (1 - expand) + expand;
      glass.style.width = pageWidth + "px";
      glass.style.height = (pageWidth * 1.71) / 2.24 + "px";
      glass.style.setProperty("--pageScale", String(scale));
      glass.style.setProperty(
        "--pageOffset",
        (((pageWidth * 1.71) / 2.24 - h * scale) / 2) * expand + "px",
      );
      projectGlass(glass, group, camera, w, h, pageWidth);
      const over = button.matches(":hover,:focus-visible");
      stage.classList.toggle("over", over);
      cursor.style.left = 14 + 72 * x + "%";
      cursor.style.top = 12 + 76 * y + "%";
      const power = reduced.matches || t > 0 ? 1 : smooth((age - 0.49) / 0.3);
      stage.style.setProperty("--power", String(power));
      stage.style.setProperty("--flash", String(Math.sin(power * Math.PI)));
      stage.style.setProperty("--on", String(smooth((power - 0.68) / 0.32)));
      stage.style.setProperty("--arrive", String(intro));
      stage.style.setProperty("--frame", String(1 - smooth((t - 0.51) / 0.39)));
      stage.style.setProperty("--button", String(1 - smooth(t / 0.14)));
      stage.style.setProperty("--bezel", String(1 - smooth(t / 0.24)));
      frame = requestAnimationFrame(render);
    }
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(stage);
    window.addEventListener("pointermove", pointer);
    stage.classList.add("ready");
    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", pointer);
      stage.classList.remove("ready", "over");
      glass.removeAttribute("style");
      stage.removeAttribute("style");
      group.traverse((m) => {
        if (m instanceof T.Mesh) {
          m.geometry.dispose();
          m.material.dispose();
        }
      });
      renderer.dispose();
    };
  }, []);
  return (
    <>
      <div className="ground" />
      <canvas ref={canvas} aria-hidden="true" />
      <button
        type="button"
        className="computer"
        onClick={onEnter}
        aria-label="Click to enter Sandeep’s portfolio"
      >
        <span>Click</span>
      </button>
    </>
  );
}
