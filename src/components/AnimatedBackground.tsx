"use client";

import { useEffect, useRef, useState } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  fadeDirection: number;
}

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [scrollY, setScrollY] = useState(0);
  const particlesRef = useRef<Particle[]>([]);
  const animationRef = useRef<number | null>(null);
  const timeRef = useRef(0);

  // Handle scroll for parallax
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Initialize and animate particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Initialize particles
    const particleCount = 50;
    particlesRef.current = Array.from({ length: particleCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 0.5,
      speedX: (Math.random() - 0.5) * 0.3,
      speedY: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.5 + 0.1,
      fadeDirection: Math.random() > 0.5 ? 1 : -1,
    }));

    // Animation loop
    const animate = () => {
      timeRef.current += 0.002;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      particlesRef.current.forEach((particle) => {
        // Update position
        particle.x += particle.speedX;
        particle.y += particle.speedY;

        // Wrap around edges
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        // Fade in/out
        particle.opacity += particle.fadeDirection * 0.003;
        if (particle.opacity >= 0.6) {
          particle.fadeDirection = -1;
        } else if (particle.opacity <= 0.1) {
          particle.fadeDirection = 1;
        }

        // Draw particle with glow
        const gradient = ctx.createRadialGradient(
          particle.x,
          particle.y,
          0,
          particle.x,
          particle.y,
          particle.size * 3
        );
        gradient.addColorStop(0, `rgba(0, 212, 255, ${particle.opacity})`);
        gradient.addColorStop(0.5, `rgba(124, 58, 237, ${particle.opacity * 0.5})`);
        gradient.addColorStop(1, "rgba(0, 212, 255, 0)");

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * 3, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  // Calculate parallax offset
  const parallaxOffset = scrollY * 0.15;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Base dark background */}
      <div className="absolute inset-0 bg-[#030305]" />

      {/* Animated gradient orbs with parallax */}
      <div
        className="absolute inset-0 transition-transform duration-100"
        style={{ transform: `translateY(${parallaxOffset * 0.3}px)` }}
      >
        {/* Primary cyan orb */}
        <div
          className="absolute h-[800px] w-[800px] rounded-full opacity-30"
          style={{
            left: "10%",
            top: "5%",
            background: "radial-gradient(circle, rgba(0, 212, 255, 0.3) 0%, transparent 70%)",
            filter: "blur(80px)",
            animation: "floatOrb1 25s ease-in-out infinite",
          }}
        />

        {/* Secondary purple orb */}
        <div
          className="absolute h-[600px] w-[600px] rounded-full opacity-25"
          style={{
            right: "5%",
            top: "20%",
            background: "radial-gradient(circle, rgba(124, 58, 237, 0.35) 0%, transparent 70%)",
            filter: "blur(80px)",
            animation: "floatOrb2 30s ease-in-out infinite",
          }}
        />

        {/* Tertiary teal orb */}
        <div
          className="absolute h-[500px] w-[500px] rounded-full opacity-20"
          style={{
            left: "30%",
            bottom: "10%",
            background: "radial-gradient(circle, rgba(6, 255, 165, 0.25) 0%, transparent 70%)",
            filter: "blur(80px)",
            animation: "floatOrb3 20s ease-in-out infinite",
          }}
        />

        {/* Additional accent orb */}
        <div
          className="absolute h-[400px] w-[400px] rounded-full opacity-20"
          style={{
            right: "25%",
            bottom: "30%",
            background: "radial-gradient(circle, rgba(0, 150, 255, 0.3) 0%, transparent 70%)",
            filter: "blur(60px)",
            animation: "floatOrb4 22s ease-in-out infinite",
          }}
        />
      </div>

      {/* Flowing gradient wave layer */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background: `
            linear-gradient(
              135deg,
              transparent 0%,
              rgba(0, 212, 255, 0.05) 25%,
              transparent 50%,
              rgba(124, 58, 237, 0.05) 75%,
              transparent 100%
            )
          `,
          backgroundSize: "400% 400%",
          animation: "gradientFlow 15s ease infinite",
          transform: `translateY(${parallaxOffset * 0.5}px)`,
        }}
      />

      {/* Secondary wave layer */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `
            linear-gradient(
              -45deg,
              transparent 0%,
              rgba(6, 255, 165, 0.03) 30%,
              transparent 60%,
              rgba(0, 212, 255, 0.03) 80%,
              transparent 100%
            )
          `,
          backgroundSize: "300% 300%",
          animation: "gradientFlow 20s ease infinite reverse",
          transform: `translateY(${parallaxOffset * 0.2}px)`,
        }}
      />

      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 opacity-60"
        style={{ transform: `translateY(${parallaxOffset * 0.1}px)` }}
      />

      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.015] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Vignette effect */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.4) 100%)",
        }}
      />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: "100px 100px",
          transform: `translateY(${parallaxOffset * 0.05}px)`,
        }}
      />

      {/* Keyframe styles */}
      <style jsx>{`
        @keyframes floatOrb1 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          25% {
            transform: translate(50px, -30px) scale(1.05);
          }
          50% {
            transform: translate(-20px, 40px) scale(0.95);
          }
          75% {
            transform: translate(30px, 20px) scale(1.02);
          }
        }

        @keyframes floatOrb2 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(-40px, 30px) scale(1.08);
          }
          66% {
            transform: translate(30px, -40px) scale(0.92);
          }
        }

        @keyframes floatOrb3 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(60px, -50px) scale(1.1);
          }
        }

        @keyframes floatOrb4 {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg);
          }
          25% {
            transform: translate(-30px, -20px) rotate(5deg);
          }
          50% {
            transform: translate(20px, 30px) rotate(-5deg);
          }
          75% {
            transform: translate(40px, -10px) rotate(3deg);
          }
        }

        @keyframes gradientFlow {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
      `}</style>
    </div>
  );
}
