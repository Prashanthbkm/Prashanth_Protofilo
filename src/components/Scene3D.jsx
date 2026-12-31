import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Persistent full-viewport cinematic Three.js 3D stage.
 * Minimalist brushed titanium, matte obsidian & warm champagne studio lighting.
 * Choreographs smoothly across scroll position and mouse parallax.
 */
export default function Scene3D({ theme }) {
  const containerRef = useRef(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 9.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Three-point minimalist studio lighting (warm champagne + crisp ivory + soft fill)
    const ambient = new THREE.AmbientLight(0xf5f2eb, theme === 'light' ? 1.1 : 0.45);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf3e6ce, theme === 'light' ? 2.2 : 2.6);
    keyLight.position.set(6, 7, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, theme === 'light' ? 1.2 : 1.8);
    rimLight.position.set(-7, -3, -6);
    scene.add(rimLight);

    const fillPoint = new THREE.PointLight(0xd4c3a1, theme === 'light' ? 12 : 22, 24);
    fillPoint.position.set(-4, 4, 4);
    scene.add(fillPoint);

    // Main sculptural group
    const sculpture = new THREE.Group();
    scene.add(sculpture);

    // 1. Matte obsidian / brushed titanium core icosahedron
    const coreGeo = new THREE.IcosahedronGeometry(1.55, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: theme === 'light' ? 0x2e2b26 : 0x1d1b18,
      metalness: 0.85,
      roughness: 0.22,
      clearcoat: 0.75,
      clearcoatRoughness: 0.16,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculpture.add(coreMesh);

    // 2. Precision champagne architectural wireframe cage
    const cageGeo = new THREE.IcosahedronGeometry(2.02, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: theme === 'light' ? 0x7a6342 : 0xdccbb0,
      wireframe: true,
      transparent: true,
      opacity: theme === 'light' ? 0.36 : 0.32,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    sculpture.add(cageMesh);

    // 3. Interlocking brushed-metal gimbal rings
    const ring1Geo = new THREE.TorusGeometry(2.75, 0.028, 28, 180);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: theme === 'light' ? 0x6b583a : 0xe4d4b7,
      metalness: 0.92,
      roughness: 0.2,
      transparent: true,
      opacity: 0.88,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI * 0.36;
    ring1.rotation.y = Math.PI * 0.18;
    sculpture.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(3.38, 0.018, 20, 180);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: theme === 'light' ? 0x45413a : 0xb8b0a2,
      metalness: 0.88,
      roughness: 0.28,
      transparent: true,
      opacity: 0.62,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = Math.PI * -0.28;
    ring2.rotation.z = Math.PI * 0.22;
    sculpture.add(ring2);

    // 4. Sculpted orbital accent knots (minimalist brushed platinum beads)
    const beadGeo = new THREE.SphereGeometry(0.065, 24, 24);
    const beadMat = new THREE.MeshStandardMaterial({
      color: theme === 'light' ? 0x7a6342 : 0xf0e4cb,
      metalness: 0.95,
      roughness: 0.12,
    });
    const bead1 = new THREE.Mesh(beadGeo, beadMat);
    bead1.position.set(2.75, 0, 0);
    ring1.add(bead1);

    const bead2 = new THREE.Mesh(beadGeo, beadMat);
    bead2.position.set(-3.38, 0, 0);
    ring2.add(bead2);

    // 5. Architectural floating platinum dust depth field
    const particleCount = 190;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: theme === 'light' ? 0x5c492e : 0xd4c3a1,
      size: 0.045,
      transparent: true,
      opacity: theme === 'light' ? 0.35 : 0.42,
      sizeAttenuation: true,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    // Smooth input targets
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollTarget = 0;
    let scrollCurrent = 0;

    const onMouseMove = (e) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollTarget = window.scrollY / maxScroll;
    };

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObs = new ResizeObserver(onResize);
    resizeObs.observe(container);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    onResize();
    onScroll();

    // Responsive initial offset
    const getHeroX = () => (window.innerWidth >= 1024 ? 2.4 : 0.4);

    const clock = new THREE.Clock();
    let rafId;
    let lastTheme = themeRef.current;

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      // Dynamic theme adaptation without recreating WebGL context
      if (lastTheme !== themeRef.current) {
        lastTheme = themeRef.current;
        const isLight = lastTheme === 'light';
        ambient.intensity = isLight ? 1.15 : 0.45;
        keyLight.intensity = isLight ? 2.2 : 2.6;
        rimLight.intensity = isLight ? 1.2 : 1.8;
        fillPoint.intensity = isLight ? 12 : 22;
        coreMat.color.setHex(isLight ? 0x2a2722 : 0x161513);
        cageMat.color.setHex(isLight ? 0x7a6342 : 0xd4c3a1);
        cageMat.opacity = isLight ? 0.36 : 0.32;
        ring1Mat.color.setHex(isLight ? 0x6b583a : 0xe4d4b7);
        ring2Mat.color.setHex(isLight ? 0x45413a : 0xb8b0a2);
        beadMat.color.setHex(isLight ? 0x7a6342 : 0xf0e4cb);
        dustMat.color.setHex(isLight ? 0x5c492e : 0xd4c3a1);
        dustMat.opacity = isLight ? 0.32 : 0.42;
      }

      // Smooth damped interpolation (cinematic weight)
      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;
      scrollCurrent += (scrollTarget - scrollCurrent) * 0.055;

      // Scroll-choreographed sculpture travel across chapters
      const heroX = getHeroX();
      const swayX = Math.sin(scrollCurrent * Math.PI * 2.1) * -heroX * 0.95;
      const targetX =
        scrollCurrent < 0.18
          ? heroX * (1 - scrollCurrent / 0.18) + swayX * (scrollCurrent / 0.18)
          : swayX;
      const targetY = Math.cos(scrollCurrent * Math.PI * 2) * 0.65;
      const targetZ = -0.6 - Math.sin(scrollCurrent * Math.PI) * 1.8;

      sculpture.position.x = targetX;
      sculpture.position.y = targetY + Math.sin(elapsed * 0.45) * 0.16;
      sculpture.position.z = targetZ;

      // Continuous sculptural rotation + scroll twist + pointer depth
      coreMesh.rotation.y = elapsed * 0.14 + scrollCurrent * Math.PI * 2.4;
      coreMesh.rotation.x = elapsed * 0.08 + pointer.y * 0.25;

      cageMesh.rotation.y = -elapsed * 0.09 + scrollCurrent * Math.PI * 1.5;
      cageMesh.rotation.z = elapsed * 0.05 + pointer.x * 0.2;

      ring1.rotation.z = elapsed * 0.12 + scrollCurrent * Math.PI * 2;
      ring1.rotation.y = Math.PI * 0.18 + pointer.x * 0.3;

      ring2.rotation.y = -elapsed * 0.1 + scrollCurrent * Math.PI * 1.8;
      ring2.rotation.x = Math.PI * -0.28 + pointer.y * 0.22;

      dust.rotation.y = elapsed * 0.015 + scrollCurrent * 0.6;
      dust.position.y = scrollCurrent * 2.2;

      // Cinematic camera parallax
      camera.position.x = pointer.x * 0.65;
      camera.position.y = -pointer.y * 0.45;
      camera.lookAt(0, 0, -1);

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObs.disconnect();
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      beadGeo.dispose();
      beadMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      <div ref={containerRef} className="absolute inset-0" />
      <div className="cinema-vignette absolute inset-0" />
      <div className="cinema-grain absolute inset-0" />
    </div>
  );
}
