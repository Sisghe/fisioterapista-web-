"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type NextParticleLogoProps = {
  src: string;
  alt: string;
  className?: string;
  particleGap?: number;
  particleSize?: number;
  mouseForce?: number;
  noise?: number;
  gravity?: number;
  maxSize?: number;
  mouseRadius?: number;
  minAlpha?: number;
  minLuminance?: number;
  minColorDistance?: number;
  useEdgeDetection?: boolean;
  edgeThreshold?: number;
};

type Particle = {
  x: number;
  y: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  color: string;
  seed: number;
};

export function NextParticleLogo({
  src,
  alt,
  className,
  particleGap = 3,
  particleSize = 1,
  mouseForce = 30,
  noise = 30,
  gravity = 0.08,
  maxSize = 586,
  mouseRadius = 140,
  minAlpha = 30,
  minLuminance = 20,
  minColorDistance = 25,
  useEdgeDetection = true,
  edgeThreshold = 35
}: NextParticleLogoProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const img = imageRef.current;
    if (!canvas || !img) {
      return;
    }

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) {
      return;
    }

    let destroyed = false;
    let particles: Particle[] = [];
    let mouse = { x: -9999, y: -9999 };
    let scaleX = 1;
    let scaleY = 1;
    const dpr = window.devicePixelRatio || 1;
    let time = 0;
    let hasParticles = false;
    let imageDrawn = false;

    const setup = () => {
      const rect = canvas.getBoundingClientRect();
      const containerWidth = rect.width || maxSize;
      const aspect = img.naturalHeight / img.naturalWidth;
      const displayWidth = Math.floor(Math.min(containerWidth, maxSize));
      const displayHeight = Math.floor(displayWidth * aspect);

      canvas.style.width = `${displayWidth}px`;
      canvas.style.height = `${displayHeight}px`;

      canvas.width = Math.round(displayWidth * dpr);
      canvas.height = Math.round(displayHeight * dpr);

      scaleX = canvas.width / displayWidth;
      scaleY = canvas.height / displayHeight;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(scaleX, scaleY);

      const sampleCanvas = document.createElement("canvas");
      sampleCanvas.width = displayWidth;
      sampleCanvas.height = displayHeight;
      const sampleCtx = sampleCanvas.getContext("2d");
      if (!sampleCtx) {
        return;
      }
      sampleCtx.clearRect(0, 0, displayWidth, displayHeight);
      sampleCtx.drawImage(img, 0, 0, displayWidth, displayHeight);
      const imageData = sampleCtx.getImageData(0, 0, displayWidth, displayHeight);
      const { data } = imageData;
      const cornerSamples = [
        0,
        (displayWidth - 1) * 4,
        (displayHeight - 1) * displayWidth * 4,
        (displayHeight * displayWidth - 1) * 4
      ];
      let bgR = 0;
      let bgG = 0;
      let bgB = 0;
      cornerSamples.forEach((idx) => {
        bgR += data[idx];
        bgG += data[idx + 1];
        bgB += data[idx + 2];
      });
      bgR /= cornerSamples.length;
      bgG /= cornerSamples.length;
      bgB /= cornerSamples.length;
      ctx.clearRect(0, 0, displayWidth, displayHeight);

      const luminanceMap = new Float32Array(displayWidth * displayHeight);
      for (let y = 0; y < displayHeight; y += 1) {
        for (let x = 0; x < displayWidth; x += 1) {
          const index = (y * displayWidth + x) * 4;
          const r = data[index];
          const g = data[index + 1];
          const b = data[index + 2];
          luminanceMap[y * displayWidth + x] =
            0.2126 * r + 0.7152 * g + 0.0722 * b;
        }
      }

      const buildParticles = (
        allowEdges: boolean,
        alphaThreshold: number,
        luminanceThreshold: number,
        colorDistanceThreshold: number
      ) => {
        const result: Particle[] = [];
        for (let y = 1; y < displayHeight - 1; y += particleGap) {
          for (let x = 1; x < displayWidth - 1; x += particleGap) {
            const index = (y * displayWidth + x) * 4;
            const alpha = data[index + 3];
            const r = data[index];
            const g = data[index + 1];
            const b = data[index + 2];
            const luminance = luminanceMap[y * displayWidth + x];
            const distance = Math.sqrt(
              (r - bgR) * (r - bgR) +
                (g - bgG) * (g - bgG) +
                (b - bgB) * (b - bgB)
            );

            let eligible =
              alpha > alphaThreshold &&
              distance > colorDistanceThreshold &&
              luminance > luminanceThreshold;

            if (allowEdges && useEdgeDetection) {
              const tl = luminanceMap[(y - 1) * displayWidth + (x - 1)];
              const tc = luminanceMap[(y - 1) * displayWidth + x];
              const tr = luminanceMap[(y - 1) * displayWidth + (x + 1)];
              const cl = luminanceMap[y * displayWidth + (x - 1)];
              const cr = luminanceMap[y * displayWidth + (x + 1)];
              const bl = luminanceMap[(y + 1) * displayWidth + (x - 1)];
              const bc = luminanceMap[(y + 1) * displayWidth + x];
              const br = luminanceMap[(y + 1) * displayWidth + (x + 1)];

              const gx = -tl + tr - 2 * cl + 2 * cr - bl + br;
              const gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
              const gradient = Math.sqrt(gx * gx + gy * gy);
              eligible = eligible && gradient > edgeThreshold;
            }

            if (eligible) {
              const seed = (x * 73856093) ^ (y * 19349663);
              result.push({
                x,
                y,
                ox: x,
                oy: y,
                vx: 0,
                vy: 0,
                color: `rgb(${r}, ${g}, ${b})`,
                seed
              });
            }
          }
        }
        return result;
      };

      particles = buildParticles(
        true,
        minAlpha,
        minLuminance,
        minColorDistance
      );

      if (particles.length === 0) {
        particles = buildParticles(false, 1, 0, minColorDistance);
      }
      hasParticles = particles.length > 0;
      imageDrawn = false;

      console.info("[NextParticleLogo]", {
        img: { w: img.naturalWidth, h: img.naturalHeight },
        display: { w: displayWidth, h: displayHeight },
        particles: particles.length,
        thresholds: {
          minAlpha,
          minLuminance,
          minColorDistance,
          edgeThreshold,
          useEdgeDetection
        }
      });
    };

    const onMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
    };

    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const step = () => {
      if (destroyed) {
        return;
      }
      const width = canvas.width / scaleX;
      const height = canvas.height / scaleY;

      ctx.clearRect(0, 0, width, height);

      time += 0.016;

      if (!hasParticles) {
        if (!imageDrawn) {
          ctx.clearRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);
          imageDrawn = true;
        }
        frameRef.current = requestAnimationFrame(step);
        return;
      }

      for (const p of particles) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const withinRadius = dist < mouseRadius;
        const force = withinRadius ? mouseForce / dist : 0;

        const noisePhase = (p.seed % 1000) / 1000;
        const noiseX =
          Math.sin(time * 2 + noisePhase * Math.PI * 2) * (noise / 120);
        const noiseY =
          Math.cos(time * 2.2 + noisePhase * Math.PI * 2) * (noise / 120);

        p.vx += (p.ox - p.x) * gravity + (dx / dist) * force + noiseX;
        p.vy += (p.oy - p.y) * gravity + (dy / dist) * force + noiseY;

        p.vx *= 0.9;
        p.vy *= 0.9;
        p.x += p.vx;
        p.y += p.vy;

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, particleSize, 0, Math.PI * 2);
        ctx.fill();
      }

      frameRef.current = requestAnimationFrame(step);
    };

    const resizeObserver = new ResizeObserver(() => {
      setup();
    });

    if (img.complete) {
      setup();
    } else {
      img.onload = setup;
    }

    resizeObserver.observe(canvas);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);

    frameRef.current = requestAnimationFrame(step);

    return () => {
      destroyed = true;
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
      resizeObserver.disconnect();
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, [
    src,
    particleGap,
    particleSize,
    mouseForce,
    noise,
    gravity,
    maxSize,
    mouseRadius,
    minAlpha,
    minLuminance,
    minColorDistance,
    useEdgeDetection,
    edgeThreshold
  ]);

  return (
    <div className={cn("relative", className)}>
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        className="next-particle"
        style={{ display: "none" }}
        data-particle-gap={particleGap}
        data-particle-size={particleSize}
        data-mouse-force={mouseForce}
        data-noise={noise}
        data-gravity={gravity}
        data-responsive-width="true"
        data-renderer="default"
      />
      <canvas
        ref={canvasRef}
        className="pointer-events-auto h-auto w-full max-w-[586px]"
        role="img"
        aria-label={alt}
      />
      <noscript>
        <img src={src} alt={alt} className="h-auto w-full max-w-[586px]" />
      </noscript>
    </div>
  );
}
