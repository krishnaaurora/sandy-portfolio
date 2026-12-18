import { useEffect, useRef, useState } from "react";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { Box, Rotate3d } from "lucide-react";

function sculpture(index: number) {
  const root = new T.Group();
  const dark = new T.MeshStandardMaterial({
    color: 0x132d4d,
    metalness: 0.62,
    roughness: 0.32,
  });
  const silver = new T.MeshStandardMaterial({
    color: 0xededeb,
    metalness: 0.45,
  });
  const accent = new T.MeshStandardMaterial({
    color: [0xec4823, 0x269756, 0x356bb4, 0xf9a032][index],
    emissive: [0x6b1003, 0x004022, 0x0e3471, 0x9e4005][index],
  });
  function add(geo: T.BufferGeometry, mat: T.Material, x = 0, y = 0, z = 0) {
    const mesh = new T.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    root.add(mesh);
    return mesh;
  }
  function box(
    w: number,
    h: number,
    d: number,
    mat: T.Material,
    x = 0,
    y = 0,
    z = 0,
  ) {
    return add(new RoundedBoxGeometry(w, h, d, 2, 0.055), mat, x, y, z);
  }
  function ring(r: number, t: number, mat: T.Material, x = 0, y = 0, z = 0) {
    return add(new T.TorusGeometry(r, t, 12, 72), mat, x, y, z);
  }
  if (index === 0) {
    for (let i = 0; i < 3; i++)
      box(3.25, 2.16, 0.14, i === 1 ? accent : dark, 0, 0, -i * 0.31);
    ring(0.35, 0.065, accent, -0.85, 0.32, 0.12);
    for (let i = 0; i < 3; i++)
      box(
        1.25 - i * 0.19,
        0.08,
        0.05,
        silver,
        0.56 - i * 0.095,
        0.56 - i * 0.25,
        0.1,
      );
    for (let i = 0; i < 11; i++)
      box(
        0.067,
        0.35,
        0.045,
        i % 3 ? accent : silver,
        -1.18 + i * 0.117,
        -0.59,
        0.1,
      );
    for (let i = 0; i < 36; i++)
      if ((i * 29) % 17 > 6)
        box(
          0.09,
          0.09,
          0.04,
          silver,
          0.64 + (i % 6) * 0.105,
          -0.82 + Math.floor(i / 6) * 0.105,
          0.1,
        );
  } else if (index === 1) {
    for (let i = 0; i < 3; i++)
      ring(
        0.96 - i * 0.18,
        0.07,
        i === 1 ? silver : accent,
        0,
        -0.94 + i * 0.15,
      ).rotation.x = Math.PI / 2;
    box(0.08, 1.74, 0.08, silver, 0, 0.11);
    for (let i = 0; i < 7; i++) {
      const leaf = add(
        new T.SphereGeometry(1, 32, 24),
        i === 6 ? silver : accent,
      );
      leaf.scale.set(0.38, 0.78, 0.12);
      leaf.rotation.z = -0.94;
      leaf.position.set(0.58, -0.16 + i * 0.21, 0);
      leaf.position.applyAxisAngle(new T.Vector3(0, 1, 0), i * 2.37);
      leaf.rotation.y = i * 2.37;
    }
  } else if (index === 2) {
    const path = [0, 1, 2, 7, 12, 11, 16, 21, 22, 23, 18, 13, 14, 19, 24];
    const points: T.Vector3[] = [];
    for (let i = 0; i < 25; i++) {
      const x = ((i % 5) - 2) * 0.58,
        y = (Math.floor(i / 5) - 2) * 0.58;
      box(0.53, 0.53, 0.28, path.includes(i) ? dark : silver, x, y, -0.23);
      points.push(new T.Vector3(x, y, 0.12));
      if (i === 0 || i === 24) ring(0.2, 0.045, accent, x, y, 0.12);
    }
    add(
      new T.TubeGeometry(
        new T.CatmullRomCurve3(path.map((i) => points[i])),
        160,
        0.065,
        10,
        false,
      ),
      accent,
    );
  } else {
    box(2.45, 2.45, 0.46, dark);
    box(1.92, 1.92, 0.18, silver, 0, 0, 0.25);
    box(1.76, 1.76, 0.24, dark, 0, 0, 0.35);
    for (let i = 0; i < 4; i++)
      for (let j = -4; j <= 4; j++) {
        const side = i % 2 === 0,
          s = i < 2 ? 1 : -1;
        box(
          side ? 0.42 : 0.12,
          side ? 0.12 : 0.42,
          0.14,
          accent,
          side ? s * 1.38 : j * 0.23,
          side ? j * 0.23 : s * 1.38,
        );
      }
    for (let i = 0; i < 4; i++)
      ring(0.19 + 0.14 * i, 0.035, i % 2 ? accent : silver, 0, 0, 0.5);
    add(new T.SphereGeometry(0.15), accent, 0, 0, 0.5);
  }
  return root;
}

export default function Model({ project }: { project: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);
  useEffect(() => {
    const el = canvas.current!;
    const context = el.getContext("webgl2", { alpha: true, antialias: true });
    if (!context) {
      queueMicrotask(() => setFallback(true));
      return;
    }
    const renderer = new T.WebGLRenderer({ canvas: el, context, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(38, 1, 0.1, 50);
    const mesh = sculpture(project);
    scene.add(mesh, new T.HemisphereLight(0xffffff, 0x394e86, 1.25));
    const key = new T.DirectionalLight(0xffffff, 3);
    key.position.set(-2, 5, 4);
    const rim = new T.DirectionalLight(0xb9fcff, 3.5);
    rim.position.set(4, 1, -2);
    scene.add(key, rim);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0,
      visible = false,
      drag = false,
      yaw = -0.37,
      pitch = project === 2 ? -0.56 : 0.24;
    let time = 0,
      last = performance.now();
    function draw() {
      const now = performance.now();
      if (!reduced && !drag) time += Math.min(40, now - last) / 1100;
      last = now;
      const progress = reduced
        ? 0
        : (el.getBoundingClientRect().top + el.clientHeight / 2) / innerHeight -
          0.5;
      mesh.rotation.set(
        pitch + Math.sin(time) * 0.07,
        yaw + Math.sin(time * 0.7) * 0.32 + progress * 1.55,
        0.12,
      );
      mesh.position.y = Math.sin(time) * 0.08;
      renderer.render(scene, camera);
    }
    function animate() {
      draw();
      if (visible && !reduced) frame = requestAnimationFrame(animate);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) animate();
    });
    observer.observe(el);
    const resize = new ResizeObserver(() => {
      if (!el.clientWidth || !el.clientHeight) return;
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.position.z = 6.65 / Math.min(1, camera.aspect);
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight, false);
      draw();
    });
    resize.observe(el);
    el.onpointerdown = (e) => {
      drag = true;
      el.setPointerCapture(e.pointerId);
    };
    el.onpointercancel = el.onlostpointercapture = () => {
      drag = false;
    };
    el.onpointermove = (e) => {
      if (drag) {
        yaw += e.movementX * 0.014;
        pitch += e.movementY * 0.014;
        draw();
      }
    };
    return () => {
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      el.onpointerdown =
        el.onpointermove =
        el.onpointercancel =
        el.onlostpointercapture =
          null;
      mesh.traverse((obj) => {
        if (obj instanceof T.Mesh) {
          if (obj instanceof T.InstancedMesh) obj.dispose();
          obj.geometry.dispose();
          obj.material.dispose();
        }
      });
      renderer.dispose();
    };
  }, [project]);
  return (
    <>
      <canvas
        ref={canvas}
        aria-label={
          ["Digital certificate", "Seedling", "Route grid", "Microcontroller"][
            project
          ]
        }
      />
      {fallback ? (
        <Box className="fallback" />
      ) : (
        <span>
          <Rotate3d size={18} /> Drag to rotate
        </span>
      )}
    </>
  );
}
