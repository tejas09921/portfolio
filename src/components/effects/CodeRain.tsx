import { useEffect, useRef } from 'react';

interface CodeChar {
  x: number;
  y: number;
  char: string;
  speed: number;
  opacity: number;
}

const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ{}[]<>()/\\|@#$%^&*';

export default function CodeRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const columns = Math.floor(canvas.width / 20);
    const drops: CodeChar[] = [];

    for (let i = 0; i < columns; i++) {
      drops.push({
        x: i * 20,
        y: Math.random() * canvas.height,
        char: chars[Math.floor(Math.random() * chars.length)],
        speed: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.3 + 0.05,
      });
    }

    let animationId: number;

    const animate = () => {
      ctx.fillStyle = 'rgba(10, 10, 15, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (const drop of drops) {
        drop.char = chars[Math.floor(Math.random() * chars.length)];
        drop.y += drop.speed;

        ctx.fillStyle = `rgba(99, 102, 241, ${drop.opacity})`;
        ctx.font = '14px "JetBrains Mono", monospace';
        ctx.fillText(drop.char, drop.x, drop.y);

        if (drop.y > canvas.height) {
          drop.y = -20;
          drop.speed = Math.random() * 2 + 0.5;
        }
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ opacity: 0.3 }}
    />
  );
}
