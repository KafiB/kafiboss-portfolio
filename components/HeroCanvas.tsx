"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface Props {
  imageSrc: string;
}

export default function HeroCanvas({ imageSrc }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // ── Renderer ──
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(window.devicePixelRatio);
    mount.appendChild(renderer.domElement);

    // ── Scene & Camera ──
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    // ── Load texture & build mesh ──
    const loader = new THREE.TextureLoader();
    let animId: number;
    let mesh: THREE.Mesh | null = null;
    let hoverTarget = 0;
    let hoverCurrent = 0;
    let mouseX = 0;
    let mouseY = 0;
    let targetRotX = 0;
    let targetRotY = 0;
    let currentRotX = 0;
    let currentRotY = 0;

    loader.load(imageSrc, (texture) => {
      texture.minFilter = THREE.LinearFilter;
      texture.magFilter = THREE.LinearFilter;

      const imgW = texture.image.width;
      const imgH = texture.image.height;
      const imageAspect = imgW / imgH;

      // Full-screen quad (fills the div exactly)
      const geo = new THREE.PlaneGeometry(2, 2);
      const mat = new THREE.ShaderMaterial({
        transparent: true,
        uniforms: {
          uTexture:    { value: texture },
          uImageAspect:{ value: imageAspect },
          uMeshAspect: { value: 1.0 },
          uHover:      { value: 0.0 },
          uMouse:      { value: new THREE.Vector2(0.5, 0.5) },
          uTime:       { value: 0.0 },
        },
        vertexShader: /* glsl */`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position.xy, 0.0, 1.0);
          }
        `,
        fragmentShader: /* glsl */`
          precision highp float;

          uniform sampler2D uTexture;
          uniform float uImageAspect;
          uniform float uMeshAspect;
          uniform float uHover;
          uniform vec2  uMouse;
          uniform float uTime;
          varying vec2  vUv;

          float easeInOut(float t) {
            return t < 0.5
              ? 4.0 * t * t * t
              : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;
          }

          vec2 rotate2D(vec2 uv, vec2 pivot, float angle) {
            float s = sin(angle);
            float c = cos(angle);
            uv -= pivot;
            uv = vec2(uv.x * c - uv.y * s, uv.x * s + uv.y * c);
            uv += pivot;
            return uv;
          }

          void main() {
            vec2 uv = vUv;

            // ── Cover fit ──
            vec2 scale = vec2(1.0);
            if (uImageAspect > uMeshAspect) {
              scale.x = uMeshAspect / uImageAspect;
            } else {
              scale.y = uImageAspect / uMeshAspect;
            }
            uv = (uv - 0.5) * scale + 0.5;

            // ── Idle breathing UV rotation (always on, subtle) ──
            float idleAngle = sin(uTime * 0.4) * 0.012;
            uv = rotate2D(uv, vec2(0.5), idleAngle);

            // ── Hover effects ──
            float h = easeInOut(clamp(uHover, 0.0, 1.0));

            // Swirl rotation from mouse position outward
            float swirlAngle = h * 0.18 * sin(uTime * 1.2);
            vec2 swirlPivot = uMouse;
            float distToMouse = length(uv - swirlPivot);
            float swirlStrength = h * 0.15 * (1.0 - smoothstep(0.0, 0.8, distToMouse));
            uv = rotate2D(uv, swirlPivot, swirlStrength);

            // Zoom
            float zoom = 0.06 * h;
            uv = (uv - 0.5) * (1.0 - zoom) + 0.5;

            // Ripple
            vec2 dir = uv - uMouse;
            float dist = length(dir);
            float ripple = h * 0.01 * sin(dist * 28.0 - uTime * 4.0);
            uv += normalize(dir + 0.001) * ripple;

            uv = clamp(uv, 0.001, 0.999);

            // ── RGB chromatic aberration ──
            float shift = h * 0.007 + sin(uTime * 0.8) * 0.001;
            float r = texture2D(uTexture, uv + vec2( shift,  shift * 0.3)).r;
            float g = texture2D(uTexture, uv).g;
            float b = texture2D(uTexture, uv + vec2(-shift, -shift * 0.3)).b;
            float a = texture2D(uTexture, uv).a;

            // subtle vignette
            float vignette = smoothstep(0.85, 0.3, length(vUv - 0.5));
            vec3 col = vec3(r, g, b) * (0.85 + 0.15 * vignette);

            gl_FragColor = vec4(col, a);
          }
        `,
      });

      mesh = new THREE.Mesh(geo, mat);
      scene.add(mesh);
    });

    // ── Resize ──
    const resize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      renderer.setSize(w, h);
      if (mesh) {
        (mesh.material as THREE.ShaderMaterial).uniforms.uMeshAspect.value = w / h;
      }
    };
    const ro = new ResizeObserver(resize);
    ro.observe(mount);
    resize();

    // ── Mouse ──
    const onMouseMove = (e: MouseEvent) => {
      const rect = mount.getBoundingClientRect();
      mouseX = (e.clientX - rect.left) / rect.width;
      mouseY = 1.0 - (e.clientY - rect.top) / rect.height;

      // normalised -1..1 for tilt
      const nx = mouseX * 2 - 1;
      const ny = mouseY * 2 - 1;
      targetRotY =  nx * 0.12;
      targetRotX = -ny * 0.08;
    };

    const onMouseEnter = () => { hoverTarget = 1; };
    const onMouseLeave = () => {
      hoverTarget = 0;
      targetRotX = 0;
      targetRotY = 0;
    };

    mount.addEventListener("mousemove",  onMouseMove);
    mount.addEventListener("mouseenter", onMouseEnter);
    mount.addEventListener("mouseleave", onMouseLeave);

    // ── Clock ──
    const clock = new THREE.Timer();

    // ── Render loop ──
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const tick = () => {
      animId = requestAnimationFrame(tick);
      const elapsed = clock.getElapsed();

      hoverCurrent = lerp(hoverCurrent, hoverTarget, 0.055);
      currentRotX  = lerp(currentRotX,  targetRotX,  0.07);
      currentRotY  = lerp(currentRotY,  targetRotY,  0.07);

      if (mesh) {
        const mat = mesh.material as THREE.ShaderMaterial;
        mat.uniforms.uHover.value = hoverCurrent;
        mat.uniforms.uMouse.value.set(mouseX, mouseY);
        mat.uniforms.uTime.value = elapsed;

        // Idle: gentle floating bob + slow Z spin
        const idleRotZ = Math.sin(elapsed * 0.35) * 0.025;
        const idleRotX = Math.sin(elapsed * 0.5) * 0.018;

        // On hover: tilt follows mouse; idle bobs fade out
        const idleFade = 1.0 - hoverCurrent;
        mesh.rotation.x = currentRotX + idleRotX * idleFade;
        mesh.rotation.y = currentRotY + Math.sin(elapsed * 0.28) * 0.015 * idleFade;
        mesh.rotation.z = idleRotZ * idleFade + hoverCurrent * Math.sin(elapsed * 1.5) * 0.018;

        // subtle scale breathe
        const breathe = 1.0 + Math.sin(elapsed * 0.6) * 0.012 * idleFade;
        mesh.scale.setScalar(breathe);
      }

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      mount.removeEventListener("mousemove",  onMouseMove);
      mount.removeEventListener("mouseenter", onMouseEnter);
      mount.removeEventListener("mouseleave", onMouseLeave);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [imageSrc]);

  return (
    <div
      ref={mountRef}
      style={{ width: "100%", height: "100%", cursor: "none" }}
    />
  );
}