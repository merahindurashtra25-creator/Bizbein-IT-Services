"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { services } from "../lib/data";
import s from "./WorkHelix.module.css";

const items = services.map((x) => ({
  title: x.title,
  src: `/images/services/${x.slug}.jpg`,
  href: x.demoUrl || `/services/${x.slug}`,
  action: x.demoUrl ? "Open demo" : "View service",
}));
const open = (url) => window.open(url, "_blank", "noopener");
const R = 6;

const vert = `
uniform float uVel, uTime, uHover;
varying vec2 vUv;
varying float vFront;
void main(){
  vUv = uv;
  vec3 p = position;
  float wave = sin(uv.x * 6.283 + uTime * 1.5) * (0.025 + uHover * 0.04);
  p.z += wave + sin(uv.y * 3.1416) * uVel * 0.9;
  p.y += sin(uv.x * 3.1416) * uVel * 0.35;
  vec4 w = modelMatrix * vec4(p, 1.0);
  vFront = smoothstep(-0.5, 1.0, w.z / length(w.xz));
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

const frag = `
uniform sampler2D uMap;
uniform float uVel, uHover, uAspect, uTime;
varying vec2 vUv;
varying float vFront;
void main(){
  vec2 half_ = vec2(0.8, 0.5);
  vec2 q = abs((vUv - 0.5) * half_ * 2.0) - half_ + 0.07;
  float d = length(max(q, 0.0)) - 0.07;
  if (d > 0.0) discard;
  vec2 fit = vec2(min(1.6 / uAspect, 1.0), min(uAspect / 1.6, 1.0));
  vec2 uv = (vUv - 0.5) * fit * (1.0 - uHover * 0.07) + 0.5;
  vec2 o = vec2(uVel * 0.08, 0.0);
  vec3 c = vec3(texture2D(uMap, uv + o).r, texture2D(uMap, uv).g, texture2D(uMap, uv - o).b);
  float sweep = smoothstep(0.12, 0.0, abs(vUv.x + vUv.y * 0.4 - fract(uTime * 0.35) * 2.2));
  c += sweep * uHover * 0.25;
  c = mix(vec3(0.02, 0.05, 0.08), c, 0.15 + 0.85 * max(vFront * vFront, uHover));
  c = mix(c, vec3(0.37, 0.83, 0.94), smoothstep(-0.018, -0.006, d) * (0.25 + 0.75 * uHover));
  gl_FragColor = vec4(c, 1.0);
}`;

export default function WorkHelix() {
  const section = useRef(null);
  const host = useRef(null);
  const [active, setActive] = useState(0);
  const [flat, setFlat] = useState(false);
  const goTo = (i) => {
    const el = section.current;
    const top = el.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + ((el.offsetHeight - innerHeight) * i) / (items.length - 1), behavior: "smooth" });
  };

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setFlat(true);
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return setFlat(true);
    }
    const el = host.current;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    const geo = new THREE.PlaneGeometry(3.6, 2.25, 48, 24);
    const pos = geo.attributes.position; // bend once, so clicks hit what is drawn
    for (let i = 0; i < pos.count; i++) {
      const a = pos.getX(i) / R;
      pos.setXYZ(i, Math.sin(a) * R, pos.getY(i), Math.cos(a) * R);
    }
    geo.computeBoundingSphere();
    const loader = new THREE.TextureLoader();
    const time = { value: 0 };
    const vel = { value: 0 };
    const cards = items.map((item) => {
      const uniforms = { uMap: { value: null }, uAspect: { value: 1.6 }, uHover: { value: 0 }, uVel: vel, uTime: time };
      uniforms.uMap.value = loader.load(item.src, (tx) => (uniforms.uAspect.value = tx.image.width / tx.image.height));
      const mat = new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, side: THREE.DoubleSide, uniforms });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.userData.url = item.href;
      scene.add(mesh);
      return mesh;
    });

    const starMat = new THREE.ShaderMaterial({
      uniforms: { uTime: time, uPx: { value: renderer.getPixelRatio() } },
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        attribute float size;
        uniform float uTime, uPx;
        varying vec3 vColor;
        void main(){
          vColor = color * (0.75 + 0.25 * sin(uTime * 2.0 + position.x * 7.0 + position.y * 13.0));
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * uPx * (14.0 / -mv.z);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        varying vec3 vColor;
        void main(){
          float a = smoothstep(0.5, 0.0, length(gl_PointCoord - 0.5));
          gl_FragColor = vec4(vColor, a);
        }`,
    });
    const tints = ["#ffffff", "#b7bcd7", "#c0c4db", "#ff9ed2", "#ffe4a0"].map((c) => new THREE.Color(c));
    const makeStars = (count, place) => {
      const pos = [], col = [], size = [];
      for (let i = 0; i < count; i++) {
        const [x, y, z, c, sz] = place(i);
        pos.push(x, y, z);
        col.push(c.r, c.g, c.b);
        size.push(sz);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
      g.setAttribute("size", new THREE.Float32BufferAttribute(size, 1));
      const points = new THREE.Points(g, starMat);
      scene.add(points);
      return points;
    };
    const rnd = (n) => (Math.random() - 0.5) * n;
    const sky = makeStars(1500, () => [rnd(46), rnd(30), rnd(30) - 6, tints[(Math.random() * 5) | 0], 1 + Math.random() ** 4 * 6]);
    // four spiral arms, warm in the core and violet-blue at the rim
    const warm = new THREE.Color("#ffe4a0"), pink = new THREE.Color("#a8aece"), blue = new THREE.Color("#838bb9");
    const galaxy = makeStars(9000, (i) => {
      const d = Math.random() ** 1.6 * 15;
      const a = ((i % 4) / 4) * Math.PI * 2 + d * 0.42;
      const spread = () => rnd(1) ** 3 * (3 + d * 0.9);
      const c = d < 6 ? warm.clone().lerp(pink, d / 6) : pink.clone().lerp(blue, (d - 6) / 9);
      return [Math.cos(a) * d + spread(), spread() * 0.35, Math.sin(a) * d + spread(), c, 2 + Math.random() * 3.5];
    });
    galaxy.position.set(0, -1, -9);
    galaxy.rotation.order = "XYZ";
    galaxy.rotation.x = 0.72;

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.position.z = R + Math.max(6.6, 4.9 / camera.aspect);
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    let mx = 0, my = 0, current = -2.5, raf = 0; // starts off-centre for a spin-in
    const ray = new THREE.Raycaster();
    const pointer = new THREE.Vector2(9, 9);
    let hovered = null, drag = null;
    const pick = (e) => {
      const r = el.getBoundingClientRect();
      pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2);
      ray.setFromCamera(pointer, camera);
      return ray.intersectObjects(cards)[0]?.object || null;
    };
    const move = (e) => {
      mx = e.clientX / innerWidth - 0.5;
      my = e.clientY / innerHeight - 0.5;
      if (drag) {
        // sideways drag turns the spiral
        scrollBy({ top: (drag.x - e.clientX) * 3, behavior: "instant" });
        drag.moved += Math.abs(e.clientX - drag.x);
        drag.x = e.clientX;
      }
      hovered = e.target === renderer.domElement ? pick(e) : null;
      el.style.cursor = hovered ? "pointer" : "grab";
    };
    const down = (e) => (drag = { x: e.clientX, moved: 0 });
    const cancel = () => (drag = null);
    const up = (e) => {
      const hit = drag && drag.moved < 8 && pick(e);
      drag = null;
      if (hit) open(hit.userData.url);
    };
    addEventListener("pointermove", move);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", cancel);
    el.addEventListener("pointerleave", cancel);

    const frame = (ms) => {
      const box = section.current.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -box.top / (box.height - innerHeight || 1)));
      const target = p * (items.length - 1);
      const step = (target - current) * 0.08;
      current += step;
      vel.value = Math.max(-0.35, Math.min(0.35, step * 4));
      time.value = ms / 1000;
      cards.forEach((m, i) => {
        const u = m.material.uniforms;
        u.uHover.value += ((m === hovered ? 1 : 0) - u.uHover.value) * 0.1;
        m.rotation.y = (i - current) * ((Math.PI * 2) / items.length);
        m.position.y = -(i - current) * 0.6;
        m.scale.setScalar(1 + u.uHover.value * 0.03);
      });
      camera.position.x += (mx * 1.2 - camera.position.x) * 0.05;
      camera.position.y += (-my * 0.8 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);
      galaxy.rotation.y = ms / 30000 + current * 0.22;
      sky.rotation.y = Math.sin(ms / 50000) * 0.1 + current * 0.03;
      renderer.render(scene, camera);
      setActive(Math.max(0, Math.round(current)));
      raf = requestAnimationFrame(frame);
    };
    // Render only while the section is on screen
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(frame);
    });
    io.observe(section.current);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      removeEventListener("pointermove", move);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", cancel);
      el.removeEventListener("pointerleave", cancel);
      cards.forEach((m) => { m.material.uniforms.uMap.value.dispose(); m.material.dispose(); });
      geo.dispose(); sky.geometry.dispose(); galaxy.geometry.dispose(); starMat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <section ref={section} className={flat ? s.flat : s.section} aria-labelledby="work-title">
      <div className={s.stage}>
        <h2 id="work-title" className={s.title}>See it live</h2>
        {flat ? (
          <ul className={s.grid}>
            {items.map((i) => (
              <li key={i.src}>
                <a href={i.href} target="_blank" rel="noopener">
                  <img src={i.src} alt="" loading="lazy" />{i.title}: {i.action.toLowerCase()}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <>
            <div ref={host} className={s.canvas} aria-hidden="true" />
            <div className={s.foot}>
              <p>{items[active].title}</p>
              <a className="btn white" href={items[active].href} target="_blank" rel="noopener">{items[active].action}</a>
              <div className={s.dots}>
                {items.map((i, n) => (
                  <button key={i.src} type="button" aria-label={i.title} aria-current={n === active} onClick={() => goTo(n)} />
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
