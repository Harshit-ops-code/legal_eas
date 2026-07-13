import React, { useEffect, useRef } from 'react';
import ReactDOM from 'react-dom';

interface Particle {
  x: number;
  y: number;
  size: number;
  baseSpeedY: number;
  speedX: number;
  opacity: number;
  color: string;
}

const MovingBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const targetProgress = useRef(0);
  const lerpedProgress = useRef(0);
  const scrollSpeed = useRef(0);
  const lastScrollTime = useRef(Date.now());
  const lastScrollY = useRef(window.scrollY);

  // Mouse tracking
  const mouseX = useRef(0);
  const mouseY = useRef(0);
  const targetMouseX = useRef(0);
  const targetMouseY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      try {
        const scrollY = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (maxScroll > 0) {
          const rawProgress = scrollY / maxScroll;
          targetProgress.current = isFinite(rawProgress) && !isNaN(rawProgress) 
            ? Math.max(0, Math.min(1, rawProgress)) 
            : 0;
        }

        const now = Date.now();
        const dt = Math.max(1, now - lastScrollTime.current);
        const dy = Math.abs(scrollY - lastScrollY.current);
        const rawSpeed = dy / dt;
        scrollSpeed.current = isFinite(rawSpeed) && !isNaN(rawSpeed) ? rawSpeed : 0;
        lastScrollTime.current = now;
        lastScrollY.current = scrollY;
      } catch (e) {
        console.error('Scroll error in background', e);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX.current = e.clientX;
      targetMouseY.current = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    targetMouseX.current = width / 2;
    targetMouseY.current = height / 2;
    mouseX.current = width / 2;
    mouseY.current = height / 2;

    // Generate floating 3D dust particles
    const particles: Particle[] = [];
    const numParticles = 45;
    for (let i = 0; i < numParticles; i++) {
      const isCyan = Math.random() > 0.7;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.5 + 0.5,
        baseSpeedY: Math.random() * 0.12 + 0.04,
        speedX: (Math.random() - 0.5) * 0.08,
        opacity: Math.random() * 0.28 + 0.04,
        color: isCyan ? '0, 242, 254' : '255, 255, 255'
      });
    }

    // Create offscreen noise pattern
    const noiseCanvas = document.createElement('canvas');
    noiseCanvas.width = 128;
    noiseCanvas.height = 128;
    const noiseCtx = noiseCanvas.getContext('2d');
    let noisePattern: CanvasPattern | null = null;
    if (noiseCtx) {
      const noiseData = noiseCtx.createImageData(128, 128);
      for (let i = 0; i < noiseData.data.length; i += 4) {
        const val = Math.floor(Math.random() * 255);
        noiseData.data[i] = val;
        noiseData.data[i + 1] = val;
        noiseData.data[i + 2] = val;
        noiseData.data[i + 3] = 15;
      }
      noiseCtx.putImageData(noiseData, 0, 0);
      noisePattern = ctx.createPattern(noiseCanvas, 'repeat');
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      if (noiseCtx) {
        noisePattern = ctx.createPattern(noiseCanvas, 'repeat');
      }
    };
    window.addEventListener('resize', handleResize);

    const cameraDist = 850;
    const project = (x: number, y: number, z: number) => {
      let denom = cameraDist + z;
      if (Math.abs(denom) < 0.001) {
        denom = denom < 0 ? -0.001 : 0.001;
      }
      const scale = cameraDist / denom;
      return {
        x: width / 2 + x * scale,
        y: height / 2 + y * scale,
        scale: scale,
        z: z
      };
    };

    const rotateY = (x: number, z: number, angle: number) => {
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      return {
        x: x * cosA - z * sinA,
        z: x * sinA + z * cosA
      };
    };

    const rotateX = (y: number, z: number, angle: number) => {
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      return {
        y: y * cosA - z * sinA,
        z: y * sinA + z * cosA
      };
    };

    const render = () => {
      try {
        ctx.clearRect(0, 0, width, height);

        let progress = lerpedProgress.current;
        progress += (targetProgress.current - progress) * 0.055;
        if (isNaN(progress) || !isFinite(progress)) {
          progress = 0;
        }
        progress = Math.max(0, Math.min(1, progress));
        lerpedProgress.current = progress;

        let curMouseX = mouseX.current;
        let curMouseY = mouseY.current;
        curMouseX += (targetMouseX.current - curMouseX) * 0.08;
        curMouseY += (targetMouseY.current - curMouseY) * 0.08;
        if (isNaN(curMouseX) || !isFinite(curMouseX)) curMouseX = width / 2;
        if (isNaN(curMouseY) || !isFinite(curMouseY)) curMouseY = height / 2;
        mouseX.current = curMouseX;
        mouseY.current = curMouseY;

        let curSpeed = scrollSpeed.current;
        curSpeed *= 0.94;
        if (isNaN(curSpeed) || !isFinite(curSpeed)) curSpeed = 0;
        scrollSpeed.current = curSpeed;

        // Dark luxury space background
        const bgGrad = ctx.createLinearGradient(0, 0, width, height);
        bgGrad.addColorStop(0, '#060810');
        bgGrad.addColorStop(0.5, '#020306');
        bgGrad.addColorStop(1, '#000000');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, width, height);

        // Ambient radial grid background
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.008)';
        ctx.lineWidth = 1;
        const step = 80;
        for (let i = step; i < Math.max(width, height) * 1.5; i += step) {
          ctx.beginPath();
          ctx.arc(width / 2, height / 2, Math.max(0, i - progress * 200), 0, Math.PI * 2);
          ctx.stroke();
        }

        // Cursor highlight glow
        const mouseGlow = ctx.createRadialGradient(
          curMouseX,
          curMouseY,
          10,
          curMouseX,
          curMouseY,
          280
        );
        mouseGlow.addColorStop(0, 'rgba(0, 242, 254, 0.035)');
        mouseGlow.addColorStop(0.4, 'rgba(79, 70, 229, 0.008)');
        mouseGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = mouseGlow;
        ctx.beginPath();
        ctx.arc(curMouseX, curMouseY, 280, 0, Math.PI * 2);
        ctx.fill();

        // Floating dust particles with speed trails
        for (let i = 0; i < numParticles; i++) {
          const p = particles[i];
          const dynamicSpeed = p.baseSpeedY + (curSpeed * 4.5);
          p.y -= dynamicSpeed;
          p.x += p.speedX;

          if (p.y < 0) {
            p.y = height;
            p.x = Math.random() * width;
          }
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;

          const stretch = 1 + curSpeed * 15;
          const alpha = p.opacity * (1 + curSpeed * 1.2);
          
          ctx.strokeStyle = `rgba(${p.color}, ${alpha})`;
          ctx.lineWidth = p.size;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x, p.y + p.size * stretch);
          ctx.stroke();
        }

        // 1. Overlapping vertical slats (single continuous wall)
        const slatWidth = 45;
        const slatGap = 10;
        const slatSpacing = slatWidth + slatGap;
        const startX = -100 - (progress * 80); 
        const numSlats = Math.ceil(width / slatSpacing) + 6;
        const twistAngle = progress * Math.PI * 0.45; 

        for (let i = 0; i < numSlats; i++) {
          const baseX = startX + i * slatSpacing;
          const yOffset = i * 15 - (progress * 150);
          const pivotX = baseX + slatWidth / 2;

          const corners = [
            { lx: -slatWidth / 2, ly: -150 + yOffset, lz: 0 },
            { lx: slatWidth / 2, ly: -150 + yOffset - 30, lz: 0 },
            { lx: slatWidth / 2, ly: height + 200, lz: 0 },
            { lx: -slatWidth / 2, ly: height + 200, lz: 0 }
          ];

          const projected = corners.map((c) => {
            const rotVal = rotateY(c.lx, c.lz, twistAngle);
            const wx = pivotX + rotVal.x - (width / 2);
            const wy = c.ly - (height / 2);
            const wz = rotVal.z;
            return project(wx, wy, wz);
          });

          const centerSlatX = (projected[0].x + projected[1].x) / 2;
          const distToMouse = Math.abs(curMouseX - centerSlatX);
          const mouseHighlight = Math.max(0, 1 - distToMouse / 400);

          ctx.beginPath();
          ctx.moveTo(projected[0].x, projected[0].y);
          ctx.lineTo(projected[1].x, projected[1].y);
          ctx.lineTo(projected[2].x, projected[2].y);
          ctx.lineTo(projected[3].x, projected[3].y);
          ctx.closePath();

          const shadingIntensity = Math.abs(Math.cos(twistAngle));
          const slatGrad = ctx.createLinearGradient(projected[0].x, 0, projected[1].x, 0);
          
          const baseR = Math.floor(28 + mouseHighlight * 15);
          const baseG = Math.floor(38 + mouseHighlight * 45);
          const baseB = Math.floor(59 + mouseHighlight * 75);

          slatGrad.addColorStop(0, `rgba(${baseR}, ${baseG}, ${baseB}, ${0.82 * shadingIntensity})`);
          slatGrad.addColorStop(0.3, `rgba(18, 25, 38, ${0.88 * shadingIntensity})`);
          slatGrad.addColorStop(0.85, `rgba(10, 14, 22, ${0.94 * shadingIntensity})`);
          slatGrad.addColorStop(1, '#020305');

          ctx.fillStyle = slatGrad;
          ctx.fill();

          ctx.strokeStyle = `rgba(255, 255, 255, ${0.04 + progress * 0.08 + mouseHighlight * 0.12})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(projected[0].x, projected[0].y);
          ctx.lineTo(projected[3].x, projected[3].y);
          ctx.stroke();
        }

        // 3. Giant Orbiting Shaded Sphere (Top Right)
        const sphereRadius = Math.min(width, height) * (0.23 + progress * 0.12); // grows larger as we scroll down
        const sphereAngle = progress * Math.PI * 0.45 + (Date.now() * 0.00005);
        
        const sx0 = width * 0.28;
        const sy0 = -height * 0.40;
        const sz0 = -200;

        const sphereRotY = rotateY(sx0, sz0, sphereAngle);
        const sphereRotX = rotateX(sy0, sphereRotY.z, sphereAngle * 0.5);

        // Orbit coordinates
        const orbitX = width / 2 + sphereRotY.x;
        const orbitY = height / 2 + sphereRotX.y;
        const orbitZ = sphereRotX.z;

        // Bottom centering target coordinates (behind the CTA in the middle)
        const targetX = width / 2 + (curMouseX - width / 2) * 0.04;
        const targetY = height * 0.35 + (curMouseY - height / 2) * 0.04;
        const targetZ = -50;

        // Blend between orbit path (at scroll top) and centering target (at scroll bottom)
        const finalWorldX = orbitX + (targetX - orbitX) * progress;
        const finalWorldY = orbitY + (targetY - orbitY) * progress;
        const finalWorldZ = orbitZ + (targetZ - orbitZ) * progress;

        const sphereProj = project(finalWorldX - (width / 2), finalWorldY - (height / 2), finalWorldZ);
        let projRadius = sphereRadius * sphereProj.scale;
        if (projRadius <= 0 || isNaN(projRadius) || !isFinite(projRadius)) {
          projRadius = 1;
        }

        const dxSphere = curMouseX - sphereProj.x;
        const dySphere = curMouseY - sphereProj.y;
        const distSphere = Math.sqrt(dxSphere * dxSphere + dySphere * dySphere);
        const sphereMouseHighlight = Math.max(0, 1 - distSphere / (projRadius * 1.5));

        const ambientGlow = ctx.createRadialGradient(
          sphereProj.x - projRadius * 0.3,
          sphereProj.y - projRadius * 0.3,
          projRadius * 0.05,
          sphereProj.x,
          sphereProj.y,
          projRadius * 1.5
        );
        ambientGlow.addColorStop(0, `rgba(0, 242, 254, ${0.06 + sphereMouseHighlight * 0.08})`);
        ambientGlow.addColorStop(0.5, 'rgba(79, 70, 229, 0.015)');
        ambientGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = ambientGlow;
        ctx.beginPath();
        ctx.arc(sphereProj.x, sphereProj.y, projRadius * 1.5, 0, Math.PI * 2);
        ctx.fill();

        const sphereGrad = ctx.createRadialGradient(
          sphereProj.x - projRadius * 0.4 + (dxSphere * 0.05),
          sphereProj.y - projRadius * 0.4 + (dySphere * 0.05),
          projRadius * 0.1,
          sphereProj.x,
          sphereProj.y,
          projRadius
        );
        sphereGrad.addColorStop(0, '#101524');
        sphereGrad.addColorStop(0.4, '#070a10');
        sphereGrad.addColorStop(0.95, '#010204');
        sphereGrad.addColorStop(1, '#000000');

        ctx.fillStyle = sphereGrad;
        ctx.beginPath();
        ctx.arc(sphereProj.x, sphereProj.y, projRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `rgba(255, 255, 255, ${0.01 + (1 - sphereProj.scale) * 0.04})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // 4. Rising planet dome at the bottom of the viewport
        if (progress > 0.1) {
          const fadeOpacity = (progress - 0.1) / 0.9;
          const domeRadius = Math.max(width * 0.8, 1000);
          const domeX = width / 2;
          // Curve rises up into the viewport at the bottom
          const domeTargetY = height + domeRadius - 30 - (progress * 130);

          ctx.beginPath();
          ctx.arc(domeX, domeTargetY, domeRadius, 0, Math.PI * 2);
          
          const domeGrad = ctx.createRadialGradient(
            domeX,
            domeTargetY - domeRadius + 120,
            20,
            domeX,
            domeTargetY,
            domeRadius
          );
          domeGrad.addColorStop(0, `rgba(79, 70, 229, ${0.1 * fadeOpacity})`);
          domeGrad.addColorStop(0.18, `rgba(18, 20, 32, ${0.9 * fadeOpacity})`);
          domeGrad.addColorStop(0.4, `rgba(0, 0, 0, ${1.0 * fadeOpacity})`);
          domeGrad.addColorStop(1, 'rgba(0, 0, 0, 1)');

          ctx.fillStyle = domeGrad;
          ctx.fill();

          ctx.strokeStyle = `rgba(255, 255, 255, ${0.04 * fadeOpacity})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(domeX, domeTargetY, domeRadius, Math.PI, Math.PI * 2);
          ctx.stroke();
        }

        // Paint noise pattern
        if (noisePattern) {
          ctx.fillStyle = noisePattern;
          ctx.fillRect(0, 0, width, height);
        }
      } catch (e) {
        console.error('Render loop frame error', e);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return ReactDOM.createPortal(
    <canvas ref={canvasRef} className="fixed inset-0 -z-10 w-full h-full block bg-black" />,
    document.body
  );
};

export default MovingBackground;
