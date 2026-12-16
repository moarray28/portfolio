import { useEffect, useRef } from "react";
import * as THREE from "three";

function createPawnMesh(colorHex, emissiveHex) {
  const group = new THREE.Group();

  // Classic Staunton Pawn lathe profile
  const points = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.62, 0.0),
    new THREE.Vector2(0.64, 0.09),
    new THREE.Vector2(0.58, 0.16),
    new THREE.Vector2(0.60, 0.22),
    new THREE.Vector2(0.46, 0.34),
    new THREE.Vector2(0.32, 0.56),
    new THREE.Vector2(0.22, 0.98),
    new THREE.Vector2(0.18, 1.32),
    new THREE.Vector2(0.32, 1.42),
    new THREE.Vector2(0.20, 1.50),
    new THREE.Vector2(0.0, 1.52),
  ];

  // 3-step anime cel-shading gradient map (RGBAFormat for universal WebGL support)
  const gradientData = new Uint8Array([
    85, 85, 85, 255,
    175, 175, 175, 255,
    255, 255, 255, 255,
  ]);
  const gradientMap = new THREE.DataTexture(gradientData, 3, 1, THREE.RGBAFormat);
  gradientMap.minFilter = THREE.NearestFilter;
  gradientMap.magFilter = THREE.NearestFilter;
  gradientMap.needsUpdate = true;

  const material = new THREE.MeshToonMaterial({
    color: colorHex,
    emissive: emissiveHex,
    emissiveIntensity: 0.12,
    gradientMap,
  });

  const outlineMat = new THREE.MeshBasicMaterial({
    color: 0x0f172a,
    side: THREE.BackSide,
    depthWrite: false,
  });

  const bodyGeo = new THREE.LatheGeometry(points, 64);
  const body = new THREE.Mesh(bodyGeo, material);
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  const bodyOutline = new THREE.Mesh(bodyGeo, outlineMat);
  bodyOutline.scale.set(1.045, 1.02, 1.045);
  group.add(bodyOutline);

  // Spherical Pawn head + anime outline
  const headGeo = new THREE.SphereGeometry(0.36, 32, 32);
  const head = new THREE.Mesh(headGeo, material);
  head.position.y = 1.80;
  head.castShadow = true;
  head.receiveShadow = true;
  group.add(head);

  const headOutline = new THREE.Mesh(headGeo, outlineMat);
  headOutline.position.y = 1.80;
  headOutline.scale.set(1.05, 1.05, 1.05);
  group.add(headOutline);

  return {
    group,
    geometries: [bodyGeo, headGeo],
    materials: [material, outlineMat, gradientMap],
  };
}

export default function ChessCorner() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 280;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    camera.position.set(0, 1.6, 5.4);
    camera.lookAt(0, 0.95, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 3-point studio lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff8ef, 1.7);
    keyLight.position.set(4, 7, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xdbeafe, 0.7);
    fillLight.position.set(-5, 2, 4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x82a8ff, 1.15);
    rimLight.position.set(-3, 5, -4);
    scene.add(rimLight);

    // Chess.com-inspired White (Ivory) & Black (Charcoal) Pawns
    const whitePawn = createPawnMesh(0xf0e9d2, 0x3b3528);
    whitePawn.group.position.set(-0.9, 0.08, 0.15);
    whitePawn.group.rotation.y = 0.3;
    scene.add(whitePawn.group);

    const blackPawn = createPawnMesh(0x312e2b, 0x161412);
    blackPawn.group.position.set(0.9, 0.08, -0.15);
    blackPawn.group.rotation.y = -0.3;
    scene.add(blackPawn.group);

    // Classic Chess.com 2-square board pedestal (#eeeed2 cream & #769656 green)
    const sqGeo = new THREE.BoxGeometry(1.65, 0.14, 1.65);
    const lightSqMat = new THREE.MeshStandardMaterial({ color: 0xeeeed2, roughness: 0.55 });
    const darkSqMat = new THREE.MeshStandardMaterial({ color: 0x769656, roughness: 0.55 });
    const lightSq = new THREE.Mesh(sqGeo, lightSqMat);
    lightSq.position.set(-0.9, 0, 0.15);
    const darkSq = new THREE.Mesh(sqGeo, darkSqMat);
    darkSq.position.set(0.9, 0, -0.15);
    scene.add(lightSq);
    scene.add(darkSq);

    let targetRotX = 0;
    let targetRotY = 0;
    const onMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetRotY = nx * 0.7;
      targetRotX = ny * 0.25;
    };
    container.addEventListener("mousemove", onMouseMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 320;
      const h = container.clientHeight || 280;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let frameId;
    const clock = new THREE.Clock();
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Smooth alternating hop/float animation
      whitePawn.group.position.y = 0.08 + Math.max(0, Math.sin(t * 2.2)) * 0.14;
      blackPawn.group.position.y = 0.08 + Math.max(0, Math.sin(t * 2.2 + Math.PI)) * 0.14;

      // Gentle playful tilt & rotation
      whitePawn.group.rotation.z = Math.sin(t * 2.2) * 0.06;
      blackPawn.group.rotation.z = -Math.sin(t * 2.2 + Math.PI) * 0.06;
      whitePawn.group.rotation.y += 0.008 + (targetRotY - whitePawn.group.rotation.y) * 0.025;
      blackPawn.group.rotation.y -= 0.008 - (targetRotY - blackPawn.group.rotation.y) * 0.025;
      whitePawn.group.rotation.x += (targetRotX - whitePawn.group.rotation.x) * 0.04;
      blackPawn.group.rotation.x += (targetRotX - blackPawn.group.rotation.x) * 0.04;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      container.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      whitePawn.geometries.forEach((g) => g.dispose());
      whitePawn.materials.forEach((m) => m.dispose());
      blackPawn.geometries.forEach((g) => g.dispose());
      blackPawn.materials.forEach((m) => m.dispose());
      sqGeo.dispose();
      lightSqMat.dispose();
      darkSqMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section id="chess" className="section-wrap section-space">
      <div className="section-heading section-heading-row">
        <div>
        
          <h2 className="section-title">Thinking three moves ahead.</h2>
        </div>
        
      </div>

      <div className="chess-corner" style={{ marginTop: 0 }}>
        <div className="chess-copy">
          <h3 className="chess-title">Every pawn counts.</h3>
          <p className="chess-desc">
            Just like in software engineering, the endgame is won by small, deliberate moves made early.
            I bring the same tactical patience to debugging, system design, and AI workflows.
          </p>

          <div className="chess-controls">
            <a
              href="https://www.chess.com/member/moreritesh"
              target="_blank"
              rel="noopener noreferrer"
              className="button button-secondary"
            >
              Challenge me on chess.com <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div
          ref={mountRef}
          className="chess-3d-wrap"
          aria-label="Interactive 3D Black and White Chess Pawns"
          style={{ width: "100%", maxWidth: "340px", height: "280px", margin: "0 auto" }}
        />
      </div>
    </section>
  );
}
