import { useEffect, useRef, useCallback } from 'react';

/**
 * StunningBackground — A highly visual, "5-star" interactive neural/constellation network.
 * Optimized for 60fps even with connections. 
 */
export default function StunningBackground() {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const mouseRef = useRef({ x: -1000, y: -1000, radius: 250 });
  
  const PARTICLE_COUNT = 60; // Enough for visual impact, low enough for good perf without backdrop-blur

  const createParticles = useCallback((w, h) => {
    const p = [];
    const colors = [
      { r: 234, g: 88, b: 12 },   // Brand Orange
      { r: 249, g: 115, b: 22 },  // Lighter Orange
      { r: 251, g: 146, b: 60 },  // Amber/Peach
    ];
    
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const color = colors[Math.floor(Math.random() * colors.length)];
      p.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        baseRadius: Math.random() * 2.5 + 1.5,
        radius: 0,
        color: color,
        alpha: Math.random() * 0.5 + 0.3,
        phase: Math.random() * Math.PI * 2,
      });
      p[i].radius = p[i].baseRadius;
    }
    return p;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false }); // alpha: false for slight perf boost if we draw solid bg
    let particles = [];
    let w, h;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.scale(dpr, dpr);
      
      if (particles.length === 0) {
        particles = createParticles(w, h);
      }
    };

    resize();
    window.addEventListener('resize', resize);

    const handleMouseMove = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };
    
    const handleMouseLeave = () => {
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    let frameCount = 0;

    const animate = () => {
      frameCount++;
      
      // Clear background with solid color (light theme bg)
      ctx.fillStyle = '#FEFCFB';
      ctx.fillRect(0, 0, w, h);

      const mouse = mouseRef.current;
      const maxDistance = 160;

      // Update particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Pulsing effect
        p.radius = p.baseRadius + Math.sin(frameCount * 0.05 + p.phase) * 0.8;

        // Mouse interaction (Repel & Parallax)
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          const pushX = (dx / dist) * force * 1.5;
          const pushY = (dy / dist) * force * 1.5;
          // Repel from mouse
          p.vx -= pushX * 0.05;
          p.vy -= pushY * 0.05;
        }

        // Friction and velocity cap
        p.vx *= 0.99;
        p.vy *= 0.99;
        
        // Base drift
        p.x += p.vx + Math.sin(frameCount * 0.01 + p.phase) * 0.2;
        p.y += p.vy + Math.cos(frameCount * 0.01 + p.phase) * 0.2;

        // Bounce off walls softly
        if (p.x < -50) p.x = w + 50;
        if (p.x > w + 50) p.x = -50;
        if (p.y < -50) p.y = h + 50;
        if (p.y > h + 50) p.y = -50;
      }

      // Draw Connections (Neural web)
      ctx.lineWidth = 1.2;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const p1 = particles[i];
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistance * maxDistance) {
            const dist = Math.sqrt(distSq);
            const opacity = (1 - dist / maxDistance) * 0.6;
            
            // Vibrant gradient lines based on distance
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(${p1.color.r}, ${p1.color.g}, ${p1.color.b}, ${opacity})`;
            ctx.stroke();
          }
        }
      }

      // Draw Particles with glow
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        
        // Glow
        ctx.shadowBlur = 15;
        ctx.shadowColor = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${p.alpha})`;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${p.alpha + 0.3})`;
        ctx.fill();
        
        // Reset shadow for next draw to prevent compound lag
        ctx.shadowBlur = 0;
      }

      // Interactive Mouse Glow (Connects mouse to nearby particles)
      if (mouse.x > 0 && mouse.y > 0) {
        ctx.lineWidth = 1.5;
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const distSq = dx * dx + dy * dy;
          
          if (distSq < (maxDistance * 1.5) * (maxDistance * 1.5)) {
            const dist = Math.sqrt(distSq);
            const opacity = (1 - dist / (maxDistance * 1.5)) * 0.4;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(234, 88, 12, ${opacity})`;
            ctx.stroke();
          }
        }
        
        // Draw mouse center orb
        const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 100);
        grad.addColorStop(0, 'rgba(234, 88, 12, 0.15)');
        grad.addColorStop(1, 'rgba(234, 88, 12, 0)');
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 100, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [createParticles]);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Background Orbs to add depth behind canvas */}
      <div className="orb orb-1 opacity-40 mix-blend-multiply" />
      <div className="orb orb-2 opacity-40 mix-blend-multiply" />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.85 }}
        aria-hidden="true"
      />
    </div>
  );
}
