"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import { galleryProjects as items } from "./workItems";
import s from "./WorkHelix.module.css";

const vert = `
uniform float uAngle, uY, uVel, uTime;
varying vec2 vUv;
varying float vFront;
void main(){
  vUv = uv;
  float a = uAngle + position.x / 4.5;
  float r = 4.5 + sin(uv.x * 3.1416 + uTime) * 0.04 + sin(uv.y * 3.1416) * uVel * 0.6;
  vec3 p = vec3(sin(a) * r, position.y + uY + position.x * uVel * 0.08, cos(a) * r);
  vFront = smoothstep(-0.4, 1.0, cos(a));
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`;

const frag = `
uniform sampler2D uMap;
uniform float uVel;
varying vec2 vUv;
varying float vFront;
void main(){
  vec2 o = vec2(uVel * 0.06, 0.0);
  vec3 c = vec3(texture2D(uMap, vUv + o).r, texture2D(uMap, vUv).g, texture2D(uMap, vUv - o).b);
  gl_FragColor = vec4(mix(vec3(0.02, 0.05, 0.08), c, 0.12 + 0.88 * vFront * vFront), 1.0);
}`;

export default function WorkHelix() {
  const section = useRef(null);
  const host = useRef(null);
  const [active, setActive] = useState(0);
  const [flat, setFlat] = useState(false);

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
    const loader = new THREE.TextureLoader();
    const time = { value: 0 };
    const vel = { value: 0 };
    const cards = items.map((item) => {
      const mat = new THREE.ShaderMaterial({
        vertexShader: vert,
        fragmentShader: frag,
        side: THREE.DoubleSide,
        uniforms: { uMap: { value: loader.load(item.src) }, uAngle: { value: 0 }, uY: { value: 0 }, uVel: vel, uTime: time },
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.frustumCulled = false; // shader moves vertices
      scene.add(mesh);
      return mat;
    });

    const dots = new Float32Array(900 * 3).map(() => (Math.random() - 0.5) * 18);
    const dotGeo = new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(dots, 3));
    const dotMat = new THREE.PointsMaterial({ color: 0x5fd4ef, size: 0.025, transparent: true, opacity: 0.6 });
    const points = new THREE.Points(dotGeo, dotMat);
    scene.add(points);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.position.z = 4.5 + Math.max(5.5, 4.7 / camera.aspect);
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    let mx = 0, my = 0, current = 0, raf = 0;
    const move = (e) => {
      mx = e.clientX / innerWidth - 0.5;
      my = e.clientY / innerHeight - 0.5;
    };
    addEventListener("pointermove", move);

    const frame = (ms) => {
      const box = section.current.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -box.top / (box.height - innerHeight || 1)));
      const target = p * (items.length - 1);
      const step = (target - current) * 0.08;
      current += step;
      vel.value = Math.max(-0.35, Math.min(0.35, step * 4));
      time.value = ms / 1000;
      cards.forEach((m, i) => {
        m.uniforms.uAngle.value = (i - current) * ((Math.PI * 2) / items.length);
        m.uniforms.uY.value = -(i - current) * 0.9;
      });
      camera.position.x += (mx * 1.2 - camera.position.x) * 0.05;
      camera.position.y += (-my * 0.8 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);
      points.rotation.y = ms / 40000 + current * 0.25;
      renderer.render(scene, camera);
      setActive(Math.round(current));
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
      cards.forEach((m) => { m.uniforms.uMap.value.dispose(); m.dispose(); });
      geo.dispose(); dotGeo.dispose(); dotMat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <section ref={section} className={flat ? s.flat : s.section} aria-labelledby="work-title">
      <div className={s.stage}>
        <h2 id="work-title" className={s.title}>Selected work</h2>
        {flat ? (
          <ul className={s.grid}>
            {items.map((i) => (
              <li key={i.src}><img src={i.src} alt={i.alt} loading="lazy" />{i.caption}</li>
            ))}
          </ul>
        ) : (
          <div ref={host} className={s.canvas} aria-hidden="true" />
        )}
        <div className={s.foot}>
          {!flat && <p>{items[active].caption}</p>}
          <Link href="/gallery" className="btn white">View gallery</Link>
        </div>
      </div>
    </section>
  );
}
