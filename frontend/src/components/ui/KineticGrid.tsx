import React, { useEffect, useRef } from 'react';

const KineticGrid: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.clientWidth;
    let height = canvas.clientHeight;
    canvas.width = width;
    canvas.height = height;

    const cols = 18;
    const rows = 18;
    const spacing = 22;

    interface Node {
      gridX: number; // Anchor grid position
      gridY: number;
      x: number;     // Current position
      y: number;
      targetX: number;
      targetY: number;
      scale: number;
      targetScale: number;
      color: string;
      colorProgress: number; // Fades between base color and crimson highlight
    }

    const nodes: Node[] = [];
    const eggplantColor = '94, 36, 78'; // Base Eggplant
    const crimsonColor = '170, 28, 65'; // Crimson Highlight
    const terracottaColor = '230, 132, 87'; // Terracotta Accent

    // Grid centering offsets
    const startX = (width - (cols - 1) * spacing) / 2;
    const startY = (height - (rows - 1) * spacing) / 2;

    for (let ix = 0; ix < cols; ix++) {
      for (let iy = 0; iy < rows; iy++) {
        const gridX = startX + ix * spacing;
        const gridY = startY + iy * spacing;
        
        nodes.push({
          gridX,
          gridY,
          x: gridX,
          y: gridY,
          targetX: gridX,
          targetY: gridY,
          scale: 1.0,
          targetScale: 1.0,
          color: eggplantColor,
          colorProgress: 0
        });
      }
    }

    // Active click ripples
    interface ClickRipple {
      x: number;
      y: number;
      radius: number;
      maxRadius: number;
      speed: number;
      strength: number;
    }
    const ripples: ClickRipple[] = [];

    // Cursor coordinates
    let mouseX = -1000;
    let mouseY = -1000;
    let isHovered = false;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
      isHovered = true;
    };

    const handleMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
      isHovered = false;
    };

    const handleCanvasClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;
      
      ripples.push({
        x: clickX,
        y: clickY,
        radius: 0,
        maxRadius: Math.max(width, height) * 0.8,
        speed: 8,
        strength: 2.2
      });
    };

    canvas.addEventListener('mousemove', handleMouseMove, { passive: true });
    canvas.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    canvas.addEventListener('click', handleCanvasClick, { passive: true });

    let animationId: number;

    const render = () => {
      animationId = requestAnimationFrame(render);
      ctx.clearRect(0, 0, width, height);

      // 1. Update Ripple waves
      ripples.forEach((r, idx) => {
        r.radius += r.speed;
        r.strength *= 0.95; // Fade wave strength over time
        if (r.radius > r.maxRadius || r.strength < 0.05) {
          ripples.splice(idx, 1);
        }
      });

      // 2. Process Grid Physics & Elastic Connections
      nodes.forEach((n) => {
        const dx = mouseX - n.gridX;
        const dy = mouseY - n.gridY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        let targetScale = 1.0;
        let pushX = 0;
        let pushY = 0;
        let highlightRatio = 0;

        // Hover elastic push & scale swell
        const hoverThreshold = 110;
        if (isHovered && dist < hoverThreshold) {
          const ratio = 1.0 - dist / hoverThreshold;
          targetScale += ratio * 1.5; // Scale up to 2.5x
          highlightRatio = ratio;

          // Push nodes away from cursor for "elastic mesh" look
          const angle = Math.atan2(n.gridY - mouseY, n.gridX - mouseX);
          const pushForce = ratio * 14;
          pushX = Math.cos(angle) * pushForce;
          pushY = Math.sin(angle) * pushForce;
        }

        // Apply Click Ripples
        ripples.forEach((r) => {
          const rdx = n.gridX - r.x;
          const rdy = n.gridY - r.y;
          const rdist = Math.sqrt(rdx * rdx + rdy * rdy);
          
          const waveWidth = 40;
          const distFromWave = Math.abs(rdist - r.radius);
          if (distFromWave < waveWidth) {
            const waveRatio = 1.0 - distFromWave / waveWidth;
            const boost = waveRatio * r.strength;
            targetScale += boost * 1.8;
            highlightRatio = Math.max(highlightRatio, waveRatio);

            const angle = Math.atan2(n.gridY - r.y, n.gridX - r.x);
            pushX += Math.cos(angle) * boost * 25;
            pushY += Math.sin(angle) * boost * 25;
          }
        });

        n.targetScale = targetScale;
        n.targetX = n.gridX + pushX;
        n.targetY = n.gridY + pushY;

        // Springy physics interpolation for positions
        n.x += (n.targetX - n.x) * 0.15;
        n.y += (n.targetY - n.y) * 0.15;

        // Lerp scale
        n.scale += (n.targetScale - n.scale) * 0.12;

        // Lerp color highlight
        n.colorProgress += (highlightRatio - n.colorProgress) * 0.1;
      });

      // 3. Draw Grid Lines (Elastic Mesh)
      ctx.lineWidth = 0.6;
      for (let ix = 0; ix < cols; ix++) {
        for (let iy = 0; iy < rows; iy++) {
          const idx = ix * rows + iy;
          const n1 = nodes[idx];

          // Draw Right Connection
          if (ix + 1 < cols) {
            const n2 = nodes[(ix + 1) * rows + iy];
            const avgScale = (n1.scale + n2.scale) / 2;
            const opacity = 0.08 + (avgScale - 1.0) * 0.15;
            
            // Grid lines fade dynamically
            ctx.strokeStyle = `rgba(94, 36, 78, ${Math.min(0.35, opacity)})`;
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.stroke();
          }

          // Draw Bottom Connection
          if (iy + 1 < rows) {
            const n2 = nodes[ix * rows + (iy + 1)];
            const avgScale = (n1.scale + n2.scale) / 2;
            const opacity = 0.08 + (avgScale - 1.0) * 0.15;

            ctx.strokeStyle = `rgba(94, 36, 78, ${Math.min(0.35, opacity)})`;
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.stroke();
          }
        }
      }

      // 4. Draw Nodes
      nodes.forEach((n) => {
        const radius = 2.0 * n.scale;
        
        // Blend colors based on scale highlight
        let colorStr = eggplantColor;
        if (n.colorProgress > 0.05) {
          const blendCrimson = Math.min(1.0, n.colorProgress * 1.3);
          colorStr = `${Math.round(94 + (170 - 94) * blendCrimson)}, ${Math.round(36 + (28 - 36) * blendCrimson)}, ${Math.round(78 + (65 - 78) * blendCrimson)}`;
        }

        ctx.fillStyle = `rgba(${colorStr}, ${0.45 + n.colorProgress * 0.45})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fill();

        // Overlay glowing core on highly scaled active nodes
        if (n.scale > 1.4) {
          ctx.fillStyle = `rgba(${terracottaColor}, ${n.colorProgress * 0.8})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, radius * 0.4, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    };

    render();

    const handleResize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      canvas.removeEventListener('click', handleCanvasClick);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="w-full h-full cursor-pointer touch-none" 
      style={{ display: 'block' }}
    />
  );
};

export default KineticGrid;
