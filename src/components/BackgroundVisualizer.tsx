import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

interface EmberParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  depth: number;
  alpha: number;
  hue: 'blue' | 'white';
  phase: number;
}

export const BackgroundVisualizer: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let scrollY = window.scrollY;
    let targetScrollY = window.scrollY;
    let scrollVelocity = 0;
    let time = 0;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleScroll = () => {
      targetScrollY = window.scrollY;
      if (progressRef.current) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
        progressRef.current.style.width = `${pct}%`;
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const particleCount = Math.min(85, Math.max(45, Math.floor((width * height) / 20000)));
    const particles: EmberParticle[] = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -(0.2 + Math.random() * 0.55),
      radius: 1.2 + Math.random() * 2.4,
      depth: 0.25 + Math.random() * 0.85,
      alpha: 0.28 + Math.random() * 0.62,
      hue: i % 3 === 0 ? 'white' : 'blue',
      phase: Math.random() * Math.PI * 2,
    }));

    const isLight = theme === 'light';

    const drawWaveRibbon = (
      baseYRatio: number,
      amplitude: number,
      frequency: number,
      speed: number,
      scrollFactor: number,
      color: string,
      lineWidth: number,
      fillAlpha: string
    ) => {
      ctx.beginPath();
      const scrollShift = scrollY * scrollFactor;
      const dynamicAmp = amplitude + Math.min(45, Math.abs(scrollVelocity) * 0.65);

      ctx.moveTo(0, height);
      for (let x = 0; x <= width; x += 24) {
        const wave1 = Math.sin(x * frequency + time * speed + scrollShift * 0.004) * dynamicAmp;
        const wave2 = Math.cos(x * (frequency * 0.55) - time * (speed * 0.7) + scrollShift * 0.0025) * (dynamicAmp * 0.45);
        const y = height * baseYRatio + wave1 + wave2;
        ctx.lineTo(x, y);
      }

      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.stroke();

      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, height * baseYRatio - dynamicAmp, 0, height);
      grad.addColorStop(0, fillAlpha);
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.fill();
    };

    const render = () => {
      time += prefersReducedMotion ? 0 : 0.016;

      const prevScroll = scrollY;
      scrollY += (targetScrollY - scrollY) * 0.14;
      scrollVelocity = scrollY - prevScroll;

      ctx.clearRect(0, 0, width, height);

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - height);
      const scrollProgress = Math.min(1, Math.max(0, scrollY / maxScroll));

      // Orbiting electric blue & crisp ice-white ambient glows
      const blueOrbX = width * (0.2 + scrollProgress * 0.6);
      const blueOrbY = height * (0.25 + Math.sin(scrollProgress * Math.PI * 2) * 0.18);
      const blueGlow = ctx.createRadialGradient(blueOrbX, blueOrbY, 0, blueOrbX, blueOrbY, Math.max(width, height) * 0.45);
      blueGlow.addColorStop(0, isLight ? 'rgba(37, 99, 235, 0.11)' : 'rgba(59, 130, 246, 0.16)');
      blueGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = blueGlow;
      ctx.fillRect(0, 0, width, height);

      const whiteOrbX = width * (0.82 - scrollProgress * 0.55);
      const whiteOrbY = height * (0.72 - Math.cos(scrollProgress * Math.PI * 1.5) * 0.22);
      const whiteGlow = ctx.createRadialGradient(whiteOrbX, whiteOrbY, 0, whiteOrbX, whiteOrbY, Math.max(width, height) * 0.4);
      whiteGlow.addColorStop(0, isLight ? 'rgba(9, 9, 11, 0.06)' : 'rgba(255, 255, 255, 0.07)');
      whiteGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = whiteGlow;
      ctx.fillRect(0, 0, width, height);

      // Flowing blue & white silk energy ribbons
      drawWaveRibbon(
        0.52 + Math.sin(scrollProgress * Math.PI) * 0.08,
        36,
        0.0028,
        0.85,
        0.45,
        isLight ? 'rgba(37, 99, 235, 0.24)' : 'rgba(59, 130, 246, 0.34)',
        1.5,
        isLight ? 'rgba(37, 99, 235, 0.04)' : 'rgba(59, 130, 246, 0.055)'
      );
      drawWaveRibbon(
        0.64 - Math.cos(scrollProgress * Math.PI) * 0.07,
        44,
        0.0021,
        -0.65,
        0.65,
        isLight ? 'rgba(15, 23, 42, 0.16)' : 'rgba(255, 255, 255, 0.22)',
        1.2,
        isLight ? 'rgba(15, 23, 42, 0.025)' : 'rgba(255, 255, 255, 0.03)'
      );
      drawWaveRibbon(
        0.78 + Math.sin(scrollProgress * Math.PI * 2) * 0.05,
        28,
        0.0035,
        1.1,
        0.3,
        isLight ? 'rgba(37, 99, 235, 0.15)' : 'rgba(147, 197, 253, 0.22)',
        1,
        'transparent'
      );

      // Update & draw parallax sparks + constellation filaments
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.x += p.vx + Math.sin(time + p.phase) * 0.18;
          p.y += p.vy - scrollVelocity * 0.35 * p.depth;
        }

        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;

        const twinkle = 0.7 + 0.3 * Math.sin(time * 2.2 + p.phase);
        const alpha = p.alpha * twinkle;

        const glowRadius = p.radius * 4.5;
        const pGrad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowRadius);
        if (p.hue === 'blue') {
          pGrad.addColorStop(0, isLight ? `rgba(37, 99, 235, ${alpha})` : `rgba(59, 130, 246, ${alpha})`);
          pGrad.addColorStop(1, 'transparent');
        } else {
          pGrad.addColorStop(0, isLight ? `rgba(15, 23, 42, ${alpha * 0.75})` : `rgba(255, 255, 255, ${alpha * 0.85})`);
          pGrad.addColorStop(1, 'transparent');
        }

        ctx.fillStyle = pGrad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle =
          p.hue === 'blue'
            ? isLight
              ? `rgba(37, 99, 235, ${Math.min(1, alpha + 0.2)})`
              : `rgba(147, 197, 253, ${Math.min(1, alpha + 0.25)})`
            : isLight
              ? `rgba(15, 23, 42, ${Math.min(1, alpha + 0.1)})`
              : `rgba(255, 255, 255, ${Math.min(1, alpha + 0.2)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 12000) {
            const lineAlpha = (1 - distSq / 12000) * (isLight ? 0.1 : 0.16);
            ctx.strokeStyle =
              p.hue === 'white' && p2.hue === 'white'
                ? isLight
                  ? `rgba(15, 23, 42, ${lineAlpha})`
                  : `rgba(255, 255, 255, ${lineAlpha})`
                : `rgba(59, 130, 246, ${lineAlpha})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [theme]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 w-full h-full pointer-events-none z-0"
      />

      <div className="fixed top-0 left-0 right-0 h-[2.5px] z-[60] pointer-events-none bg-transparent">
        <div
          ref={progressRef}
          className="h-full w-0 bg-gradient-to-r from-blue-600 via-blue-400 to-white transition-[width] duration-75 ease-out shadow-[0_0_10px_rgba(59,130,246,0.7)]"
        />
      </div>
    </>
  );
};
