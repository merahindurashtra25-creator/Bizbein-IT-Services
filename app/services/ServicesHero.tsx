"use client";

import * as React from "react";
import Link from "next/link";
import * as THREE from "three";
import { services } from "@/lib/data";
import QuickQuote from "@/components/QuickQuote";

// name, glow 1, glow 2, particle colour, particle kind
const SEASONS = [
  ["Spring", "#5b2b52", "#1a2135", "#f58fb0", "leaf"],
  ["Summer", "#212944", "#f8b50e66", "#f8b50e", "dot"],
  ["Monsoon", "#202842", "#1b2137", "#99a4c6", "rain"],
  ["Autumn", "#5a2442", "#f8b50e66", "#e0662a", "leaf"],
  ["Winter", "#1d243a", "#222a45", "#faf8f3", "snow"],
];
const image = (slug: string) => `/images/services/${slug}.jpg`;

export default function ServicesHero() {
  const root = React.useRef<HTMLElement>(null);
  const gl = React.useRef<HTMLDivElement>(null);
  const fx = React.useRef<HTMLCanvasElement>(null);
  const frameBox = React.useRef<HTMLDivElement>(null);
  const hovered = React.useRef<number | null>(null);
  const [active, setActive] = React.useState(0);
  const [season, setSeason] = React.useState(0);
  const activeRef = React.useRef(0);
  activeRef.current = active;

  React.useEffect(() => {
    const el = root.current!;
    const canvas = fx.current!;
    const g = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-item]"));
    const particles = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), r: 2 + Math.random() * 7 }));
    const mouse = { x: 0, y: 0 };
    let zone = 0;

    const onScroll = () => {
      const box = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -box.top / (box.height - window.innerHeight || 1)));
      zone = Math.min(4, Math.floor(p * 5));
      setSeason(zone);
      let best = 0;
      let distance = Infinity;
      items.forEach((item, i) => {
        const d = Math.abs(item.getBoundingClientRect().top - window.innerHeight / 2);
        if (d < distance) {
          distance = d;
          best = i;
        }
      });
      hovered.current = null;
      setActive(best);
    };
    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX / window.innerWidth - 0.5;
      mouse.y = e.clientY / window.innerHeight - 0.5;
    };

    // 3D laptop
    let renderer: THREE.WebGLRenderer | null = null;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.z = 10;
    const laptop = new THREE.Group();
    const lid = new THREE.Group();
    const material = (color: number) => new THREE.MeshStandardMaterial({ color, metalness: 0.6, roughness: 0.4 });
    const box = (w: number, h: number, d: number, color: number, parent: THREE.Object3D, x = 0, y = 0, z = 0) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material(color));
      mesh.position.set(x, y, z);
      parent.add(mesh);
    };
    box(4.4, 0.16, 3, 0x5a6178, laptop);
    for (let r = 0; r < 5; r++)
      for (let k = 0; k < 12; k++) box(0.27, 0.04, 0.24, 0x11131a, laptop, -1.77 + k * 0.322, 0.1, -1.05 + r * 0.3);
    box(1.4, 0.02, 0.75, 0x3b4054, laptop, 0, 0.09, 0.95);
    box(4.4, 2.9, 0.1, 0x5a6178, lid, 0, 1.45);
    const loader = new THREE.TextureLoader();
    const textures = services.map((s) => {
      const t = loader.load(image(s.slug));
      t.colorSpace = THREE.SRGBColorSpace;
      return t;
    });
    const screen = new THREE.MeshBasicMaterial({ map: textures[0] });
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(4.15, 2.65), screen);
    panel.position.set(0, 1.45, 0.056);
    lid.add(panel);
    lid.position.z = -1.5;
    laptop.add(lid);
    scene.add(laptop, new THREE.AmbientLight(0xffffff, 0.6));
    [[0xc04cff, -6, 3, 2], [0x25d0c8, 6, 2, 3], [0xffffff, 0, 6, 5]].forEach(([color, x, y, z]) => {
      const light = new THREE.DirectionalLight(color, 1.8);
      light.position.set(x, y, z);
      scene.add(light);
    });
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      gl.current!.appendChild(renderer.domElement);
    } catch {
      renderer = null; // no WebGL: titles and particles still work
    }

    // the same laptop, drawn inside the box on the first screen
    const host = frameBox.current!;
    let boxRenderer: THREE.WebGLRenderer | null = null;
    const boxCamera = new THREE.PerspectiveCamera(35, 16 / 9, 0.1, 100);
    boxCamera.position.z = 7.2;
    try {
      boxRenderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      boxRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      host.appendChild(boxRenderer.domElement);
    } catch {
      boxRenderer = null;
    }

    const resize = () => {
      boxRenderer?.setSize(host.clientWidth, host.clientHeight);
      boxCamera.aspect = host.clientWidth / host.clientHeight;
      boxCamera.updateProjectionMatrix();
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = w;
      canvas.height = h;
      renderer?.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };

    // poses along the section: x, y, z, turn, tilt. The first screen shows it in the box instead.
    const poses = [
      [2.3, -0.6, 1.5, -0.55, 0.22],
      [2.3, -0.8, 1, -0.6, 0.3],
      [1.8, -0.9, -0.5, -0.6, 0.3],
      [1.4, -1.1, 1.5, -0.55, 0.18],
    ];
    const current = [...poses[0]];
    let open = 0;
    let frame = 0;

    const draw = (t: number) => {
      const [, , , colour, kind] = SEASONS[zone];
      const { width, height } = canvas;
      g.clearRect(0, 0, width, height);
      g.fillStyle = g.strokeStyle = colour;
      for (const q of particles) {
        if (!still) q.y = (q.y + ((kind === "rain" ? 0.012 : kind === "dot" ? 0.0005 : 0.0012) * q.r) / 5) % 1;
        const x = q.x * width + (kind === "rain" ? 0 : Math.sin(t / 900 + q.r * 9) * 30);
        const y = q.y * height;
        g.globalAlpha = q.r / 12;
        g.beginPath();
        if (kind === "rain") {
          g.moveTo(x, y);
          g.lineTo(x - 4, y + 22);
          g.stroke();
        } else {
          g.ellipse(x, y, q.r * (kind === "leaf" ? 1.8 : 0.7), q.r * 0.7, t / 800 + q.r, 0, 7);
          g.fill();
        }
      }

      const rect = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -rect.top / (rect.height - window.innerHeight || 1))) * (poses.length - 1);
      const i = Math.min(poses.length - 2, Math.floor(p));
      const f = (p - i) * (p - i) * (3 - 2 * (p - i));
      current.forEach((v, n) => {
        current[n] = v + (poses[i][n] + (poses[i + 1][n] - poses[i][n]) * f - v) * 0.07;
      });
      open += (1 - open) * 0.025;
      const narrow = width < 800;
      const fit = narrow ? 1 : Math.min(1, camera.aspect / 1.9); // keeps it in its half on smaller screens
      laptop.scale.setScalar(fit);
      laptop.position.set(narrow ? 0 : current[0] * (camera.aspect / 2), current[1] + (still ? 0 : Math.sin(t / 1100) * 0.08), current[2] - (narrow ? 5 : 0));
      laptop.rotation.set(current[4] + (still ? 0 : mouse.y * 0.15), current[3] + (still ? 0 : mouse.x * 0.3), 0);
      lid.rotation.x = 1.5 - open * 1.72;
      const map = textures[hovered.current ?? activeRef.current];
      if (screen.map !== map) screen.map = map;
      const inBox = host.getBoundingClientRect().bottom > 80;
      gl.current!.style.opacity = inBox ? "0" : "1";
      if (inBox) {
        laptop.scale.setScalar(1);
        laptop.position.set(0, -1.25, 0);
        laptop.rotation.set(0.24, still ? 0.35 : 0.35 * Math.sin(t / 2200) + mouse.x * 0.3, 0);
        boxRenderer?.render(scene, boxCamera);
      } else renderer?.render(scene, camera);
      frame = requestAnimationFrame(draw);
    };

    resize();
    onScroll();
    frame = requestAnimationFrame(draw);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          (o.material as THREE.Material).dispose();
        }
      });
      textures.forEach((t) => t.dispose());
      renderer?.dispose();
      renderer?.domElement.remove();
      boxRenderer?.dispose();
      boxRenderer?.domElement.remove();
    };
  }, []);

  const [name, a, b] = SEASONS[season];

  return (
    <section ref={root} className="relative bg-[#0b0d16] text-white">
      {/* stays on screen only while this section is in view */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: `radial-gradient(60% 60% at 68% 30%, ${b}, transparent), radial-gradient(70% 70% at 20% 70%, ${a}, transparent)` }}
        />
        <div ref={gl} className="absolute inset-0" />
        <canvas ref={fx} className="absolute inset-0 h-full w-full" />
        <span className="absolute bottom-5 left-6 text-sm text-white/70">{name}</span>
      </div>
      </div>

      <div className="relative grid min-h-screen gap-8 px-[6vw] pb-12 pt-24 lg:grid-cols-2">
        {/* left: heading above the boxed 3D laptop */}
        <div className="flex min-w-0 flex-col justify-center gap-6">
          <h1 className="font-serif text-[clamp(32px,3.6vw,60px)] leading-[1.1]">We Make Good Websites</h1>
          <div ref={frameBox} aria-hidden="true" className="aspect-video w-full overflow-hidden rounded-2xl border border-white/20 bg-black/25" />
        </div>
        <div id="enquiry" className="w-full max-w-md self-center justify-self-center text-[#1e263d]">
          <QuickQuote source="services" />
        </div>
      </div>

      <ul className="relative min-h-screen py-[30vh]">
        {services.map((s, i) => (
          <li key={s.slug} data-item className="my-3">
            <Link
              href={`/services/${s.slug}`}
              onMouseEnter={() => {
                hovered.current = i;
                setActive(i);
              }}
              onFocus={() => {
                hovered.current = i;
                setActive(i);
              }}
              className={`block px-[8vw] text-[clamp(34px,5.4vw,86px)] font-extralight leading-tight transition-opacity ${
                i === active ? "opacity-100" : "opacity-25"
              }`}
            >
              {s.title}
              {i === active && (
                <span className="block max-w-md text-sm font-normal text-white/80">
                  {s.summary} {s.timeline}.
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
