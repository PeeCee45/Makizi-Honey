import { useEffect, useRef } from "react";
import * as THREE from "three";

// A stylised 3D bee built from simple shapes in the Makizi brand colours.
// It hovers and flaps over the hero, drifts along a gentle path, and is drawn
// toward the cursor (or finger) when it is near the hero panel.
// No model file is needed. To use a real .glb model later, replace buildBee().

const COLORS = {
  yellow: 0xffc700, // Golden Yellow
  orange: 0xfea000, // Orange
  chocolate: 0x59371b, // Chocolate
  ink: 0x22150a,
};

type Wing = { pivot: THREE.Group; side: number };

function buildBee() {
  const root = new THREE.Group();
  const bee = new THREE.Group();
  bee.position.x = 0.45; // centre the body on the group origin
  root.add(bee);

  const yellow = new THREE.MeshStandardMaterial({ color: COLORS.yellow, roughness: 0.4 });
  const orange = new THREE.MeshStandardMaterial({ color: COLORS.orange, roughness: 0.7 });
  const dark = new THREE.MeshStandardMaterial({ color: COLORS.chocolate, roughness: 0.55 });
  const ink = new THREE.MeshStandardMaterial({ color: COLORS.ink, roughness: 0.25, metalness: 0.15 });
  const wingMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.6,
    roughness: 0.15,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  // Thorax (fuzzy orange) and head (chocolate)
  const thorax = new THREE.Mesh(new THREE.SphereGeometry(0.5, 32, 24), orange);
  thorax.scale.set(1, 0.9, 0.95);
  bee.add(thorax);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.36, 32, 24), dark);
  head.position.set(0.62, 0.05, 0);
  bee.add(head);

  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 16), ink);
    eye.position.set(0.82, 0.12, side * 0.2);
    bee.add(eye);

    const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.55, 6), ink);
    antenna.position.set(1.12, 0.45, side * 0.14);
    antenna.rotation.z = -0.8;
    bee.add(antenna);

    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), ink);
    tip.position.set(1.32, 0.64, side * 0.14);
    bee.add(tip);
  }

  // Abdomen: a stretched yellow ellipsoid with chocolate stripes
  const abdomen = new THREE.Mesh(new THREE.SphereGeometry(1, 36, 24), yellow);
  abdomen.scale.set(0.85, 0.55, 0.55);
  abdomen.position.x = -0.95;
  bee.add(abdomen);

  for (const t of [-0.5, -0.15, 0.2, 0.55]) {
    const r = 0.55 * Math.sqrt(1 - (t / 0.85) ** 2);
    const stripe = new THREE.Mesh(new THREE.TorusGeometry(r + 0.005, 0.055, 12, 40), dark);
    stripe.rotation.y = Math.PI / 2;
    stripe.position.set(-0.95 + t, 0, 0);
    bee.add(stripe);
  }

  const stinger = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.25, 10), ink);
  stinger.rotation.z = Math.PI / 2;
  stinger.position.set(-1.9, 0, 0);
  bee.add(stinger);

  // Legs
  for (const side of [-1, 1]) {
    for (const x of [0.28, 0, -0.28]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.02, 0.5, 6), ink);
      leg.position.set(x, -0.55, side * 0.22);
      leg.rotation.x = -side * 0.5;
      bee.add(leg);
    }
  }

  // Wings: each hangs off a pivot so it can flap about the body's long axis
  const wings: Wing[] = [];
  for (const side of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(0.05, 0.42, side * 0.18);
    const wing = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 12), wingMat);
    wing.scale.set(0.42, 0.02, 0.78);
    wing.position.set(-0.2, 0, side * 0.72);
    pivot.add(wing);
    bee.add(pivot);
    wings.push({ pivot, side });
  }

  return { root, wings };
}

function createRenderer(): THREE.WebGLRenderer | null {
  try {
    return new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  } catch {
    return null; // WebGL not available: the hero simply shows without the bee
  }
}

export default function HeroBee() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const renderer = createRenderer();
    if (!renderer) return;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    const canvas = renderer.domElement;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    mount.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
    camera.position.set(0, 0, 6);

    scene.add(new THREE.HemisphereLight(0xfff4d6, COLORS.chocolate, 1.2));
    const sun = new THREE.DirectionalLight(0xffffff, 2.4);
    sun.position.set(2.5, 3.5, 4);
    scene.add(sun);

    const { root, wings } = buildBee();
    root.scale.setScalar(0.5);
    scene.add(root);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      if (reduceMotion) renderer.render(scene, camera);
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);

    const setWings = (angle: number) => {
      for (const w of wings) w.pivot.rotation.x = -w.side * angle;
    };

    // Reduced motion: one still frame, no animation loop.
    if (reduceMotion) {
      root.position.set(0.3, 0.5, 0);
      root.rotation.z = 0.15;
      setWings(0.6);
      renderer.render(scene, camera);
      return () => {
        resizeObserver.disconnect();
        disposeAll(scene, renderer, mount);
      };
    }

    // Cursor / touch influence
    const pointer = { x: 0, y: 0, active: 0, target: 0 };
    const onMove = (e: PointerEvent) => {
      const r = mount.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = -(((e.clientY - r.top) / r.height) * 2 - 1);
      pointer.target = Math.abs(nx) < 1.5 && Math.abs(ny) < 1.5 ? 1 : 0;
      pointer.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointer.y = THREE.MathUtils.clamp(ny, -1, 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let time = 0;
    let last = performance.now();
    let faceRight = true;
    let yaw = 0;
    let raf = 0;
    let running = false;
    let visible = true;
    const prev = new THREE.Vector3();

    const tick = () => {
      raf = requestAnimationFrame(tick);
      const now = performance.now();
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      time += dt;

      pointer.active += (pointer.target - pointer.active) * Math.min(1, dt * 3);

      // Gentle figure-of-eight path, blended with the pointer position
      const orbitX = Math.sin(time * 0.7) * 0.8;
      const orbitY = 0.35 + Math.sin(time * 1.4) * 0.3;
      const pointerX = pointer.x * 1.1;
      const pointerY = pointer.y * 0.9;
      const mix = pointer.active * 0.85;
      const targetX = orbitX + (pointerX - orbitX) * mix;
      const targetY = orbitY + (pointerY - orbitY) * mix + Math.sin(time * 8) * 0.03;

      prev.copy(root.position);
      const k = Math.min(1, dt * 2.5);
      root.position.x += (targetX - root.position.x) * k;
      root.position.y += (targetY - root.position.y) * k;

      const vx = dt > 0 ? (root.position.x - prev.x) / dt : 0;
      const vy = dt > 0 ? (root.position.y - prev.y) / dt : 0;

      // Turn to face the direction of travel, and bank slightly with vertical motion
      if (vx > 0.08) faceRight = true;
      else if (vx < -0.08) faceRight = false;
      const targetYaw = faceRight ? 0 : Math.PI;
      yaw += (targetYaw - yaw) * Math.min(1, dt * 4);
      root.rotation.y = yaw;
      root.rotation.z = THREE.MathUtils.clamp(vy * 0.2, -0.5, 0.5) * (faceRight ? 1 : -1);

      // Wing flap
      setWings(0.5 + 0.5 * Math.sin(time * Math.PI * 2 * 11));

      renderer.render(scene, camera);
    };

    const start = () => {
      if (running || !visible || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    // Pause when scrolled out of view or the tab is hidden
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(mount);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);

    start();

    return () => {
      stop();
      io.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
      disposeAll(scene, renderer, mount);
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0" aria-hidden="true" />;
}

function disposeAll(scene: THREE.Scene, renderer: THREE.WebGLRenderer, mount: HTMLElement) {
  scene.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.dispose();
      const m = obj.material;
      if (Array.isArray(m)) m.forEach((x) => x.dispose());
      else m.dispose();
    }
  });
  renderer.dispose();
  if (renderer.domElement.parentElement === mount) mount.removeChild(renderer.domElement);
}
