import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";

export default function PurpleScrollWave() {
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
    restDelta: 0.0001,
  });

  // Map scroll progress (0 -> 1) to vertical position across the viewport (-10vh to 85vh)
  const translateY = useTransform(smoothScroll, [0, 1], ["-10vh", "85vh"]);
  const glowOpacity = useTransform(smoothScroll, [0, 0.05, 0.95, 1], [0.7, 0.95, 0.95, 0.75]);
  const waveScale = useTransform(smoothScroll, [0, 0.5, 1], [1, 1.1, 1]);

  const [time, setTime] = useState(0);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm) return;

    const start = performance.now();
    const animate = (now: number) => {
      setTime((now - start) * 0.0015);
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  // Generate dynamic wave path control points for continuous fluid wave animation
  const generateWavePath = (offset: number, amplitude: number, frequency: number) => {
    const points: string[] = [];
    const width = 1200;
    const steps = 12;

    for (let i = 0; i <= steps; i++) {
      const x = (i / steps) * width;
      const y =
        Math.sin(time * 2 + (i / steps) * frequency + offset) * amplitude +
        Math.cos(time * 1.5 + (i / steps) * (frequency * 0.7)) * (amplitude * 0.5);
      if (i === 0) {
        points.push(`M ${x} ${150 + y}`);
      } else {
        const prevX = ((i - 1) / steps) * width;
        const cpX1 = prevX + (x - prevX) / 2;
        const cpX2 = prevX + (x - prevX) / 2;
        points.push(`C ${cpX1} ${150 + y}, ${cpX2} ${150 + y}, ${x} ${150 + y}`);
      }
    }

    return points.join(" ");
  };

  const path1 = generateWavePath(0, 45, 4);
  const path2 = generateWavePath(1.8, 35, 5);
  const path3 = generateWavePath(3.5, 50, 3.5);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
    >
      {/* Light Wave Container that travels down the background as user scrolls */}
      <motion.div
        style={{
          y: translateY,
          opacity: glowOpacity,
          scale: waveScale,
        }}
        className="absolute left-0 right-0 h-[450px] w-full will-change-transform"
      >
        {/* Soft Background Ambient Light Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[260px] bg-gradient-to-r from-purple-900/0 via-purple-600/25 to-indigo-800/0 blur-[90px] rounded-full pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[150px] bg-gradient-to-r from-violet-600/0 via-fuchsia-500/30 to-purple-600/0 blur-[60px] rounded-full pointer-events-none" />

        {/* Dynamic SVG Wave Lines */}
        <svg
          viewBox="0 0 1200 300"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="purpleWaveGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7c3aed" stopOpacity="0" />
              <stop offset="20%" stopColor="#a855f7" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#c084fc" stopOpacity="1" />
              <stop offset="80%" stopColor="#818cf8" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#4f46e5" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="purpleWaveGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6d28d9" stopOpacity="0" />
              <stop offset="25%" stopColor="#c084fc" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#e879f9" stopOpacity="0.95" />
              <stop offset="75%" stopColor="#a855f7" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#4338ca" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="purpleWaveGrad3" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#581c87" stopOpacity="0" />
              <stop offset="30%" stopColor="#7c3aed" stopOpacity="0.6" />
              <stop offset="60%" stopColor="#a855f7" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#312e81" stopOpacity="0" />
            </linearGradient>

            <filter id="purpleGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="14" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>

            <filter id="brightGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="24" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Deep Ambient Purple Wave */}
          <path
            d={path3}
            stroke="url(#purpleWaveGrad3)"
            strokeWidth="38"
            strokeLinecap="round"
            filter="url(#brightGlow)"
            opacity="0.6"
          />

          {/* Vibrant Wave Ribbon */}
          <path
            d={path1}
            stroke="url(#purpleWaveGrad1)"
            strokeWidth="12"
            strokeLinecap="round"
            filter="url(#purpleGlow)"
            opacity="0.9"
          />

          {/* Bright Core Wave Ray */}
          <path
            d={path2}
            stroke="url(#purpleWaveGrad2)"
            strokeWidth="4"
            strokeLinecap="round"
            filter="url(#purpleGlow)"
            opacity="0.95"
          />
        </svg>

        {/* Ambient floating light sparkles along the wave */}
        <div className="absolute inset-0 flex justify-around items-center opacity-70">
          <div
            className="w-2.5 h-2.5 rounded-full bg-purple-300 shadow-[0_0_12px_#c084fc] animate-pulse"
            style={{ transform: `translateY(${Math.sin(time * 3) * 20}px)` }}
          />
          <div
            className="w-3 h-3 rounded-full bg-fuchsia-300 shadow-[0_0_16px_#e879f9] animate-pulse"
            style={{ transform: `translateY(${Math.cos(time * 2.5) * 25}px)` }}
          />
          <div
            className="w-2 h-2 rounded-full bg-violet-200 shadow-[0_0_10px_#a855f7] animate-pulse"
            style={{ transform: `translateY(${Math.sin(time * 3.5) * 18}px)` }}
          />
          <div
            className="w-3.5 h-3.5 rounded-full bg-purple-200 shadow-[0_0_18px_#c084fc] animate-pulse"
            style={{ transform: `translateY(${Math.cos(time * 2) * 22}px)` }}
          />
        </div>
      </motion.div>
    </div>
  );
}
