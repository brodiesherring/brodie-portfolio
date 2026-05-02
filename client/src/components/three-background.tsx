import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  size: number;
  color: string;
  alpha: number;
}

interface Shape {
  x: number;
  y: number;
  radius: number;
  sides: number;
  rotation: number;
  rotationSpeed: number;
  color: string;
  alpha: number;
  strokeWidth: number;
}

export default function ThreeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = canvas.offsetWidth;
    let height = canvas.offsetHeight;
    canvas.width = width;
    canvas.height = height;

    const mouse = { x: width / 2, y: height / 2 };
    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    window.addEventListener("mousemove", onMouseMove);

    const colors = ["#00f5ff", "#9333ea", "#fbbf24", "#3b82f6", "#a78bfa"];

    // Particles
    const PARTICLE_COUNT = 160;
    const particles: Particle[] = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: Math.random(),
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      vz: 0,
      size: Math.random() * 2 + 0.5,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: Math.random() * 0.6 + 0.2,
    }));

    // Wireframe shapes
    const SHAPE_COUNT = 5;
    const shapes: Shape[] = [
      { x: width * 0.78, y: height * 0.28, radius: 80, sides: 3, rotation: 0, rotationSpeed: 0.004, color: "#00f5ff", alpha: 0.12, strokeWidth: 1 },
      { x: width * 0.15, y: height * 0.6, radius: 60, sides: 6, rotation: 0.5, rotationSpeed: -0.003, color: "#9333ea", alpha: 0.14, strokeWidth: 1 },
      { x: width * 0.88, y: height * 0.72, radius: 45, sides: 4, rotation: Math.PI / 4, rotationSpeed: 0.006, color: "#fbbf24", alpha: 0.12, strokeWidth: 1 },
      { x: width * 0.5, y: height * 0.85, radius: 35, sides: 5, rotation: 0, rotationSpeed: -0.005, color: "#00f5ff", alpha: 0.08, strokeWidth: 1 },
      { x: width * 0.22, y: height * 0.18, radius: 55, sides: 8, rotation: 0, rotationSpeed: 0.002, color: "#a78bfa", alpha: 0.1, strokeWidth: 1 },
    ];

    // Rings
    const rings = [
      { cx: width * 0.72, cy: height * 0.4, rx: 120, ry: 40, rotation: 0, speed: 0.004, color: "#00f5ff", alpha: 0.08 },
      { cx: width * 0.3, cy: height * 0.55, rx: 90, ry: 30, rotation: 1.2, speed: -0.003, color: "#9333ea", alpha: 0.07 },
    ];

    const drawPolygon = (shape: Shape) => {
      ctx.save();
      ctx.translate(shape.x, shape.y);
      ctx.rotate(shape.rotation);
      ctx.beginPath();
      for (let i = 0; i < shape.sides; i++) {
        const angle = (i / shape.sides) * Math.PI * 2;
        const px = Math.cos(angle) * shape.radius;
        const py = Math.sin(angle) * shape.radius;
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = shape.color;
      ctx.globalAlpha = shape.alpha;
      ctx.lineWidth = shape.strokeWidth;
      ctx.stroke();
      ctx.restore();
    };

    const drawEllipse = (ring: typeof rings[0]) => {
      ctx.save();
      ctx.translate(ring.cx, ring.cy);
      ctx.rotate(ring.rotation);
      ctx.beginPath();
      ctx.ellipse(0, 0, ring.rx, ring.ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle = ring.color;
      ctx.globalAlpha = ring.alpha;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    };

    const CONNECTION_DIST = 110;

    let frameId: number;
    let elapsed = 0;
    let lastTime = performance.now();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const now = performance.now();
      const delta = (now - lastTime) / 1000;
      lastTime = now;
      elapsed += delta;

      ctx.clearRect(0, 0, width, height);
      ctx.globalAlpha = 1;

      // Mouse influence
      const mx = (mouse.x / width - 0.5) * 0.6;
      const my = (mouse.y / height - 0.5) * 0.6;

      // Update & draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx + mx * 0.08;
        p.y += p.vy + my * 0.08;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Connections
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECTION_DIST) {
            ctx.globalAlpha = (1 - dist / CONNECTION_DIST) * 0.12;
            ctx.strokeStyle = p.color;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }

      // Draw shapes
      ctx.globalAlpha = 1;
      for (const shape of shapes) {
        shape.rotation += shape.rotationSpeed;
        // Subtle mouse parallax
        const savedX = shape.x;
        const savedY = shape.y;
        shape.x += mx * 5;
        shape.y += my * 5;
        drawPolygon(shape);
        shape.x = savedX;
        shape.y = savedY;
      }

      // Draw rings
      for (const ring of rings) {
        ring.rotation += ring.speed;
        drawEllipse(ring);
      }

      // Gradient orbs (ambient light)
      const drawOrb = (cx: number, cy: number, r: number, color: string, a: number) => {
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        grad.addColorStop(0, color.replace(")", `, ${a})`).replace("rgb", "rgba"));
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.globalAlpha = 1;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
      };

      drawOrb(
        width * 0.2 + Math.sin(elapsed * 0.3) * 30,
        height * 0.3 + Math.cos(elapsed * 0.2) * 20,
        220,
        "rgb(0,245,255)",
        0.045
      );
      drawOrb(
        width * 0.78 + Math.sin(elapsed * 0.25 + 1) * 25,
        height * 0.65 + Math.cos(elapsed * 0.18 + 2) * 20,
        200,
        "rgb(147,51,234)",
        0.05
      );
    };

    animate();

    const handleResize = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
