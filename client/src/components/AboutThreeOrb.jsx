import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const PILLARS = [
  {
    title: "AI Engineering",
    detail: "Built an AI Quote Assistant & Claude Code + MCP developer tools at Revvity.",
  },
  {
    title: "Full-Stack Systems",
    detail: "Shipping end-to-end products with React, Node.js, FastAPI, PostgreSQL & MongoDB.",
  },
  {
    title: "Academic Foundation",
    detail: "MCA (9.04 CGPA) & B.Sc. IT (9.08 CGPA) — grounded in CS fundamentals.",
  },
  {
    title: "Chess Mindset",
    detail: "Pattern recognition, trade-off analysis, and staying calm when the position gets sharp.",
  },
];

export default function AboutThreeOrb() {
  const mountRef = useRef(null);
  const [pillarIndex, setPillarIndex] = useState(0);
  const pulseRef = useRef(0);

  const handleCycle = () => {
    setPillarIndex((prev) => (prev + 1) % PILLARS.length);
    pulseRef.current = 1;
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 220;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 50);
    camera.position.set(0, 0, 5.2);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const isDark = () => document.body.classList.contains("dark");
    const getColors = () =>
      isDark()
        ? { primary: 0x82a8ff, secondary: 0xff9a76 }
        : { primary: 0x2563eb, secondary: 0xd97706 };

    const colors = getColors();

    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambient);
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.3);
    dirLight.position.set(3, 4, 5);
    scene.add(dirLight);

    const knotGeo = new THREE.TorusKnotGeometry(1.0, 0.28, 120, 20);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: colors.primary,
      wireframe: true,
      roughness: 0.25,
      metalness: 0.2,
      clearcoat: 0.7,
    });
    const knot = new THREE.Mesh(knotGeo, knotMat);
    scene.add(knot);

    const orbitGroup = new THREE.Group();
    const nodeGeo = new THREE.SphereGeometry(0.085, 16, 16);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: colors.secondary,
      emissive: colors.secondary,
      emissiveIntensity: 0.35,
    });
    [
      [1.8, 0.4, 0],
      [-1.7, -0.5, 0.4],
      [0.2, 1.65, -0.6],
      [-0.4, -1.6, 0.5],
    ].forEach(([x, y, z]) => {
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      node.position.set(x, y, z);
      orbitGroup.add(node);
    });
    scene.add(orbitGroup);

    let targetX = 0;
    let targetY = 0;
    const onMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      targetY = ((e.clientX - rect.left) / rect.width - 0.5) * 1.4;
      targetX = ((e.clientY - rect.top) / rect.height - 0.5) * 1.0;
    };
    container.addEventListener("mousemove", onMouseMove, { passive: true });

    const observer = new MutationObserver(() => {
      const c = getColors();
      knotMat.color.setHex(c.primary);
      nodeMat.color.setHex(c.secondary);
      nodeMat.emissive.setHex(c.secondary);
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 320;
      const h = container.clientHeight || 220;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let frameId;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (pulseRef.current > 0.01) {
        knot.rotation.y += 0.08 * pulseRef.current;
        pulseRef.current *= 0.9;
      }
      knot.rotation.x += 0.004 + (targetX - knot.rotation.x) * 0.03;
      knot.rotation.y += 0.006 + (targetY - knot.rotation.y) * 0.03;
      orbitGroup.rotation.y -= 0.005;
      orbitGroup.rotation.z += 0.002;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      container.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      observer.disconnect();
      knotGeo.dispose();
      knotMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const current = PILLARS[pillarIndex];

  return (
    <div
      className="about-three-card"
      onClick={handleCycle}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleCycle();
        }
      }}
      title="Click to explore what drives my work"
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        borderRadius: "1.25rem",
        border: "1px solid var(--line)",
        background: "var(--surface)",
        padding: "1.25rem 1.5rem",
        cursor: "pointer",
        minHeight: "310px",
      }}
    >
      <div
        ref={mountRef}
        style={{ width: "100%", height: "200px" }}
        aria-label="Interactive 3D sculpture representing Ritesh's engineering pillars"
      />

      <div style={{ textAlign: "left", marginTop: "0.5rem" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "0.35rem",
          }}
        >
          <span
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.75rem",
              fontWeight: 600,
              color: "var(--accent-one)",
              textTransform: "uppercase",
              letterSpacing: "0.04em",
            }}
          >
            {pillarIndex + 1}/{PILLARS.length} · {current.title}
          </span>
          <span
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.72rem",
              color: "var(--muted)",
            }}
          >
            Click to cycle →
          </span>
        </div>
        <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--ink)", lineHeight: 1.5 }}>
          {current.detail}
        </p>
      </div>
    </div>
  );
}
