import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ThreeDAsset: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    // --- Scene Setup ---
    const scene = new THREE.Scene();

    // --- Camera Setup ---
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
    camera.position.set(0, 0, 24);

    // --- Renderer Setup ---
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    // --- Lighting Setup ---
    const ambientLight = new THREE.AmbientLight('#ffffff', 0.95);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight('#ffffff', 1.5);
    dirLight.position.set(5, 15, 20);
    scene.add(dirLight);

    const crimsonLight = new THREE.PointLight('#AA1C41', 25, 120);
    crimsonLight.position.set(10, 8, 10);
    scene.add(crimsonLight);

    const goldLight = new THREE.PointLight('#FFE8B4', 30, 120);
    goldLight.position.set(-10, -8, 8);
    scene.add(goldLight);

    // --- Materials ---
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ffffff'),
      roughness: 0.08,
      metalness: 0.02,
      transmission: 0.95,
      ior: 1.5,
      thickness: 3.5,
      transparent: true,
      opacity: 1.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });

    const glassCrimson = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#AA1C41'),
      roughness: 0.12,
      metalness: 0.05,
      transmission: 0.9,
      ior: 1.45,
      thickness: 2.0,
      transparent: true,
    });

    const glassEggplant = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#5E244E'),
      roughness: 0.15,
      metalness: 0.05,
      transmission: 0.9,
      ior: 1.45,
      thickness: 2.0,
      transparent: true,
    });

    // --- 1. Centerpiece (Interlocking Glass Rings) ---
    const mainGroup = new THREE.Group();
    mainGroup.position.set(5.2, 0, 0); // Positioned to the right of Hero text
    scene.add(mainGroup);

    const ring1Geom = new THREE.TorusGeometry(4.2, 0.26, 16, 100);
    const ring1 = new THREE.Mesh(ring1Geom, glassMaterial);
    mainGroup.add(ring1);

    const ring2Geom = new THREE.TorusGeometry(3.4, 0.22, 16, 100);
    const ring2 = new THREE.Mesh(ring2Geom, glassMaterial);
    ring2.rotation.x = Math.PI / 2;
    mainGroup.add(ring2);

    // --- 2. Ambient 3D Dust/Star Particles (Moving space depth) ---
    const particleCount = 280;
    const particlesGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const opacities = new Float32Array(particleCount);

    for (let i = 0; i < particleCount * 3; i += 3) {
      // Scatter dust in a wide volume around the camera path
      positions[i] = (Math.random() - 0.5) * 45;      // X
      positions[i + 1] = (Math.random() - 0.5) * 90;  // Y (longer height for page scrolling)
      positions[i + 2] = (Math.random() - 0.5) * 20;  // Z
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Custom circular points material
    const particleMaterial = new THREE.PointsMaterial({
      color: new THREE.Color('#5E244E'),
      size: 0.18,
      transparent: true,
      opacity: 0.35,
      blending: THREE.NormalBlending
    });

    const dustField = new THREE.Points(particlesGeometry, particleMaterial);
    scene.add(dustField);

    // --- 3. Scattered Floating Satellites ---
    interface FloatingShape {
      mesh: THREE.Mesh;
      baseX: number;
      baseY: number;
      baseZ: number;
      rotSpeedX: number;
      rotSpeedY: number;
    }

    const floatingShapes: FloatingShape[] = [];

    // Satellite 1: Thin Crimson Glass Ring
    const sat1Geom = new THREE.TorusGeometry(1.2, 0.12, 16, 48);
    const sat1Mesh = new THREE.Mesh(sat1Geom, glassCrimson);
    sat1Mesh.position.set(-8, -12, -4);
    scene.add(sat1Mesh);
    floatingShapes.push({
      mesh: sat1Mesh,
      baseX: -8,
      baseY: -12,
      baseZ: -4,
      rotSpeedX: 0.3,
      rotSpeedY: 0.5
    });

    // Satellite 2: Small Glass Sphere
    const sat2Geom = new THREE.SphereGeometry(0.85, 32, 32);
    const sat2Mesh = new THREE.Mesh(sat2Geom, glassEggplant);
    sat2Mesh.position.set(7, -26, -2);
    scene.add(sat2Mesh);
    floatingShapes.push({
      mesh: sat2Mesh,
      baseX: 7,
      baseY: -26,
      baseZ: -2,
      rotSpeedX: 0.1,
      rotSpeedY: 0.2
    });

    // Satellite 3: Thin Glass Torus
    const sat3Geom = new THREE.TorusGeometry(0.9, 0.1, 16, 48);
    const sat3Mesh = new THREE.Mesh(sat3Geom, glassMaterial);
    sat3Mesh.position.set(-6, -42, -5);
    scene.add(sat3Mesh);
    floatingShapes.push({
      mesh: sat3Mesh,
      baseX: -6,
      baseY: -42,
      baseZ: -5,
      rotSpeedX: 0.4,
      rotSpeedY: 0.1
    });

    // --- Scroll & Mouse Interaction Physics ---
    let targetScrollRatio = 0;
    let lerpedScrollRatio = 0;

    let targetMouseX = 0;
    let targetMouseY = 0;
    let lerpedMouseX = 0;
    let lerpedMouseY = 0;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight || 1;
      targetScrollRatio = Math.max(0, Math.min(1.0, scrollY / maxScroll));
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // --- Animation loop ---
    let animationId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth interpolation
      lerpedScrollRatio += (targetScrollRatio - lerpedScrollRatio) * 0.05;
      lerpedMouseX += (targetMouseX - lerpedMouseX) * 0.045;
      lerpedMouseY += (targetMouseY - lerpedMouseY) * 0.045;

      // --- FULL MOVEABLE BACKGROUND CAMERA PATH ---
      // Camera moves vertically along the layout as you scroll:
      // Y scrolls from 0 to -42. Camera orbits and tilts slightly based on mouse
      const cameraY = lerpedScrollRatio * -40;
      
      camera.position.x = lerpedMouseX * 3.5;
      camera.position.y = cameraY + (lerpedMouseY * 2.5);
      
      // Zooms in and out slightly as you scroll down
      camera.position.z = 24 - (Math.sin(lerpedScrollRatio * Math.PI) * 4);

      // Camera continuously focuses slightly below the scroll point, adding natural perspective tilt
      camera.lookAt(new THREE.Vector3(0, cameraY - 1, 0));

      // Rotate centerpiece rings
      ring1.rotation.y = elapsedTime * 0.24 + (lerpedScrollRatio * Math.PI);
      ring1.rotation.x = elapsedTime * 0.14 + (lerpedScrollRatio * 0.5);

      ring2.rotation.y = -elapsedTime * 0.18 - (lerpedScrollRatio * Math.PI * 0.5);
      ring2.rotation.z = elapsedTime * 0.2;

      // Update floating satellites (drift slowly)
      floatingShapes.forEach((s) => {
        s.mesh.position.y = s.baseY + Math.sin(elapsedTime * 0.5 + s.baseX) * 0.8;
        s.mesh.position.x = s.baseX + Math.cos(elapsedTime * 0.4 + s.baseY) * 0.5;
        s.mesh.position.z = s.baseZ;

        s.mesh.rotation.y = elapsedTime * s.rotSpeedY;
        s.mesh.rotation.x = elapsedTime * s.rotSpeedX;
      });

      // Orbit point lights for dynamic reflections on the glass
      crimsonLight.position.x = Math.sin(elapsedTime * 0.6) * 14;
      crimsonLight.position.z = Math.cos(elapsedTime * 0.6) * 14;
      crimsonLight.position.y = cameraY + Math.sin(elapsedTime * 0.3) * 6;

      goldLight.position.x = -Math.sin(elapsedTime * 0.4) * 14;
      goldLight.position.y = cameraY + Math.cos(elapsedTime * 0.4) * 8;

      renderer.render(scene, camera);
    };

    animate();

    // --- Resize handler ---
    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      if (mountRef.current && renderer.domElement) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        mountRef.current.removeChild(renderer.domElement);
      }
      ring1Geom.dispose();
      ring2Geom.dispose();
      glassMaterial.dispose();
      glassCrimson.dispose();
      glassEggplant.dispose();
      sat1Geom.dispose();
      sat2Geom.dispose();
      sat3Geom.dispose();
      particlesGeometry.dispose();
      particleMaterial.dispose();
    };
  }, []);

  return (
    <div 
      ref={mountRef} 
      className="fixed inset-0 w-screen h-screen pointer-events-none z-0 overflow-hidden" 
    />
  );
};

export default ThreeDAsset;
