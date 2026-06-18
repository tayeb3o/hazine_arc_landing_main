import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

export default function ParticleBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particles: Particle[] = [];
    let animationFrameId: number;
    let width = 0;
    let height = 0;

    // Initialize particles based on container size
    const initParticles = (w: number, h: number) => {
      particles = [];
      // Dynamic count based on size: standard density, allow up to 120 particles for more depth
      const count = Math.min(Math.floor((w * h) / 12000), 120);
      
      const themeColors = [
        "rgba(59, 130, 246, 0.5)",  // Vivid blue with transparency
        "rgba(0, 255, 204, 0.4)", // Cyber cyan
        "rgba(217, 70, 239, 0.35)",  // Subtle violet accent
        "rgba(255, 255, 255, 0.15)"  // Deep background stars
      ];

      for (let i = 0; i < count; i++) {
        // Randomly place within width & height
        // Give layered depth sizes: some very small (background), some larger (foreground)
        const isForeground = Math.random() > 0.8;
        const radius = isForeground ? Math.random() * 2.5 + 1.5 : Math.random() * 1.5 + 0.5;
        const speedMult = isForeground ? 0.6 : 0.2;

        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * speedMult, // Keep it slow and ambient, foreground faster
          vy: (Math.random() - 0.5) * speedMult,
          radius: radius, 
          color: themeColors[Math.floor(Math.random() * themeColors.length)],
        });
      }
    };

    // Draw frame
    const animate = () => {
      if (!ctx || width === 0 || height === 0) return;

      ctx.clearRect(0, 0, width, height);

      // 1. Draw a subtle cybernetic digital grid network as another layer
      ctx.strokeStyle = "rgba(59, 130, 246, 0.03)";
      ctx.lineWidth = 1;
      const gridSize = 100;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // 2. Update and draw particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        // Bounce check with offset padding
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Keep inside bounds
        p.x = Math.max(0, Math.min(width, p.x));
        p.y = Math.max(0, Math.min(height, p.y));

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        
        // Add subtle glow to larger foreground particles
        if (p.radius > 2) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = p.color;
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.shadowBlur = 0; // reset
      });

      // 3. Draw connecting lines between close particles
      ctx.lineWidth = 0.7;
      const connectionDist = 130;

      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDist) {
            // Draw connection
            const alpha = (1 - dist / connectionDist) * 0.12;
            
            // Subtle transition between cyan and blue for links
            ctx.strokeStyle = `rgba(59, 130, 246, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    // Debounce state helper if needed, but since we update size under ResizeObserver
    // we can optimize re-initialization with a debounce timer or direct check
    let resizeTimeout: any;

    // Use ResizeObserver for perfect fluid container sizing compliance
    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries || entries.length === 0) return;
      const { width: newWidth, height: newHeight } = entries[0].contentRect;

      // Update canvas backing store size
      canvas.width = newWidth;
      canvas.height = newHeight;
      width = newWidth;
      height = newHeight;

      // Debounce the particle initialization to avoid jitter on rapid resize
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        initParticles(newWidth, newHeight);
      }, 150);
    });

    resizeObserver.observe(container);

    // Start rendering loop
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      clearTimeout(resizeTimeout);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0"
      id="performance-particle-backdrop"
    >
      <canvas
        ref={canvasRef}
        className="block w-full h-full opacity-65"
      />
    </div>
  );
}
