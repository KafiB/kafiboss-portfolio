"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { STLLoader } from "three/examples/jsm/loaders/STLLoader.js";

export default function AboutModelCanvas() {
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
        const camera = new THREE.PerspectiveCamera(45, mount.clientWidth / mount.clientHeight, 0.1, 100);
        camera.position.set(0, 0, 10);

        // ── Lighting ──
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6); // Slightly brighter base
        scene.add(ambientLight);

        const purpleLight = new THREE.DirectionalLight(0xc778dd, 3.5);
        purpleLight.position.set(5, 5, 5);
        scene.add(purpleLight);

        const fillLight = new THREE.DirectionalLight(0xabb2bf, 1.5);
        fillLight.position.set(-5, 0, 2);
        scene.add(fillLight);

        // ── Create Animation Wrapper (The Fix) ──
        const modelGroup = new THREE.Group();
        scene.add(modelGroup);

        // ── Load STL Model ──
        const loader = new STLLoader();
        let mesh: THREE.Mesh | null = null;
        let animId: number;

        loader.load("/models/hacker.stl", (geometry) => {
            // 1. Mathematically center the model
            geometry.computeBoundingBox();
            const boundingBox = geometry.boundingBox;
            if (!boundingBox) return;
            const center = boundingBox.getCenter(new THREE.Vector3());
            geometry.translate(-center.x, -center.y, -center.z);

            // 2. Auto-scale
            const size = boundingBox.getSize(new THREE.Vector3());
            const maxDim = Math.max(size.x, size.y, size.z);

            // 🛠️ TWEAK THIS: Change 9 to a smaller number if it's too big, or larger if too small
            const autoScale = 9 / maxDim;

            // 3. Material
            const material = new THREE.MeshStandardMaterial({
                color: 0x282c33,
                roughness: 0.3,
                metalness: 0.8,
            });

            mesh = new THREE.Mesh(geometry, material);
            mesh.scale.set(autoScale, autoScale, autoScale);

            // 🛠️ TWEAK THIS: Stand the model upright! 
            // Math.PI / 2 equals 90 degrees. 
            // If he is still sideways, try: Math.PI / 2 (positive) or 0
            mesh.rotation.x = -Math.PI / 2;

            // 🛠️ TWEAK THIS: Face the camera
            // If he is facing backwards, change this to Math.PI (180 degrees)
            mesh.rotation.z = 0;

            // Add to the GROUP, not the scene directly
            modelGroup.add(mesh);
        });

        // ── Resize Handler ──
        const resize = () => {
            const w = mount.clientWidth;
            const h = mount.clientHeight;
            renderer.setSize(w, h);
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
        };
        const ro = new ResizeObserver(resize);
        ro.observe(mount);
        resize();

        // ── Mouse Interaction ──
        // ── Mouse Interaction ──
        let mouseX = 0;
        let mouseY = 0;
        let targetX = 0;
        let targetY = 0;

        const onMouseMove = (e: MouseEvent) => {
            const rect = mount.getBoundingClientRect();
            // Calculate mouse position (-1 to 1)
            mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            mouseY = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        };
        mount.addEventListener("mousemove", onMouseMove);

        // ── Render Loop ──
        // FIXED: Changed back to THREE.Clock() so it doesn't crash!
        const clock = new THREE.Clock();

        // Variables for buttery smooth mouse following
        let currentRotX = 0;
        let currentRotY = 0;

        const tick = () => {
            animId = requestAnimationFrame(tick);
            const elapsed = clock.getElapsedTime(); // FIXED: getElapsedTime()

            // 1. Calculate target rotation based on mouse
            // Tweak the 0.5 to make him look further or less far
            targetX = mouseX * 0.5;
            targetY = mouseY * 0.5;

            // 2. Smoothly ease (lerp) the current rotation towards the target
            currentRotX += 0.05 * (targetY - currentRotX);
            currentRotY += 0.05 * (targetX - currentRotY);

            // 3. Apply Animations to the Group
            // Floating up and down
            modelGroup.position.y = -0.5 + Math.sin(elapsed * 2) * 0.1;

            // Look up/down (Mouse Y)
            modelGroup.rotation.x = currentRotX;

            // Look left/right (Mouse X) + Slow idle spin
            modelGroup.rotation.y = elapsed * 0.2 + currentRotY;

            renderer.render(scene, camera);
        };
        tick();

        // ── Cleanup ──
        return () => {
            cancelAnimationFrame(animId);
            ro.disconnect();
            mount.removeEventListener("mousemove", onMouseMove);
            if (mesh) {
                mesh.geometry.dispose();
                (mesh.material as THREE.Material).dispose();
            }
            renderer.dispose();
            if (mount.contains(renderer.domElement)) {
                mount.removeChild(renderer.domElement);
            }
        };
    }, []);

    return <div ref={mountRef} style={{ width: "100%", height: "100%", cursor: "grab" }} />;
}