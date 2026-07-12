import React, { useEffect, useRef } from 'react';

const InteractiveCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    // --- SETUP PARAMETERS (3D LIQUID AURORA GRADIENTS) ---
    const BASE_COLOR = '#FAF9F5'; // Crisp warm eggshell white base

    interface GradientOrb {
      baseX: number; // Centered anchor ratio
      baseY: number;
      radius: number;
      color: string;
      speedX: number;
      speedY: number;
      scrollFactorX: number;
      scrollFactorY: number;
    }

    // Four massive gradient color blobs (Hex palette mapped to low-opacity RGBA)
    const orbs: GradientOrb[] = [
      {
        baseX: 0.8,
        baseY: 0.25,
        radius: width > 768 ? 950 : 550,
        color: 'rgba(255, 232, 180, 0.65)', // Light Butter #FFE8B4 (Main warm ambient light)
        speedX: 0.00015,
        speedY: 0.0002,
        scrollFactorX: -0.25,
        scrollFactorY: 0.45
      },
      {
        baseX: 0.15,
        baseY: 0.75,
        radius: width > 768 ? 850 : 450,
        color: 'rgba(230, 132, 87, 0.16)', // Terracotta #E68457 (Secondary warm glow)
        speedX: 0.00022,
        speedY: 0.00018,
        scrollFactorX: 0.35,
        scrollFactorY: -0.35
      },
      {
        baseX: 0.85,
        baseY: 0.8,
        radius: width > 768 ? 800 : 400,
        color: 'rgba(170, 28, 65, 0.12)', // Crimson #AA1C41 (Accent vibrant red)
        speedX: 0.00018,
        speedY: 0.00025,
        scrollFactorX: -0.15,
        scrollFactorY: -0.25
      },
      {
        baseX: 0.35,
        baseY: 0.15,
        radius: width > 768 ? 750 : 350,
        color: 'rgba(94, 36, 78, 0.07)', // Eggplant #5E244E (Soft dark contrast)
        speedX: 0.00025,
        speedY: 0.00012,
        scrollFactorX: 0.2,
        scrollFactorY: 0.35
      }
    ];

    // --- SCROLL & MOUSE INTERPOLATION ---
    let targetScroll = 0;
    let lerpedScroll = 0;

    let targetMouseX = 0;
    let targetMouseY = 0;
    let lerpedMouseX = 0;
    let lerpedMouseY = 0;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight || 1;
      targetScroll = scrollY / maxScroll;
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / width - 0.5) * 60; // Max 60px shift
      targetMouseY = (e.clientY / height - 0.5) * 60;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let animationId: number;

    const render = (time: number) => {
      if (document.hidden) {
        animationId = requestAnimationFrame(render);
        return;
      }

      animationId = requestAnimationFrame(render);

      // Smooth interpolation for scroll/mouse
      lerpedScroll += (targetScroll - lerpedScroll) * 0.05;
      lerpedMouseX += (targetMouseX - lerpedMouseX) * 0.05;
      lerpedMouseY += (targetMouseY - lerpedMouseY) * 0.05;

      // Base background color fill
      ctx.fillStyle = BASE_COLOR;
      ctx.fillRect(0, 0, width, height);

      // Render flowing Liquid Gradient Orbs
      orbs.forEach((orb) => {
        // 1. Slow time-based natural drift (sine/cosine waves)
        const driftX = Math.sin(time * orb.speedX) * (width * 0.12);
        const driftY = Math.cos(time * orb.speedY) * (height * 0.12);

        // 2. Scroll-driven translation (morphs colors and layers as you scroll down)
        const scrollShiftX = lerpedScroll * width * orb.scrollFactorX;
        const scrollShiftY = lerpedScroll * height * orb.scrollFactorY;

        // 3. Mouse-driven parallax shift
        const mouseShiftX = lerpedMouseX * 0.8;
        const mouseShiftY = lerpedMouseY * 0.8;

        // Final coordinate calculation
        const x = (width * orb.baseX) + driftX + scrollShiftX + mouseShiftX;
        const y = (height * orb.baseY) + driftY + scrollShiftY + mouseShiftY;

        // Draw radial gradient orb
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, orb.radius);
        gradient.addColorStop(0, orb.color);
        gradient.addColorStop(1, 'transparent');

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
      });
    };

    animationId = requestAnimationFrame(render);

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      
      // Update orb dimensions on screen resize
      orbs[0].radius = width > 768 ? 950 : 550;
      orbs[1].radius = width > 768 ? 850 : 450;
      orbs[2].radius = width > 768 ? 800 : 400;
      orbs[3].radius = width > 768 ? 750 : 350;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 w-screen h-screen pointer-events-none z-0" 
      style={{ willChange: 'transform' }}
    />
  );
};

export default InteractiveCanvas;
