"use client";

import { useEffect, useRef } from "react";

type LatticeFieldLayerProps = {
  className?: string;
  columns?: number;
  rows?: number;
  waveAmplitude?: number;
  pulseSpeed?: number;
  pulseLength?: number;
  accentFrequency?: number;
  interactionStrength?: number;
  variationChangeInterval?: number;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function smoothstep(value: number) {
  const clamped = clamp(value, 0, 1);
  return clamped * clamped * (3 - 2 * clamped);
}

function colorWithAlpha(color: string, alpha: number) {
  if (color.startsWith("#")) {
    const hex = color.slice(1);
    const normalized =
      hex.length === 3
        ? hex
            .split("")
            .map((char) => char + char)
            .join("")
        : hex;
    const red = Number.parseInt(normalized.slice(0, 2), 16);
    const green = Number.parseInt(normalized.slice(2, 4), 16);
    const blue = Number.parseInt(normalized.slice(4, 6), 16);
    return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
  }

  if (color.startsWith("rgb(")) {
    return color.replace("rgb(", "rgba(").replace(")", `, ${alpha})`);
  }

  if (color.startsWith("rgba(")) {
    return color.replace(/[\d.]+\)\s*$/, `${alpha})`);
  }

  return color;
}

type Point = { x: number; y: number };

export function LatticeFieldLayer({
  className = "",
  columns = 18,
  rows = 12,
  waveAmplitude = 18,
  pulseSpeed = 0.16,
  pulseLength = 0.16,
  accentFrequency = 0.28,
  interactionStrength = 0.18,
  variationChangeInterval = 12000,
}: LatticeFieldLayerProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!wrap || !canvas || !context) {
      return;
    }

    const wrapElement = wrap;
    const canvasElement = canvas;
    const ctx = context;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const styles = window.getComputedStyle(document.documentElement);
    const accentColor = styles.getPropertyValue("--accent").trim() || "#FFAB00";
    const textPrimary =
      styles.getPropertyValue("--text-primary").trim() || "rgb(245,245,245)";
    const textSecondary =
      styles.getPropertyValue("--text-secondary").trim() || "rgba(245,245,245,0.78)";
    const gridColor = styles.getPropertyValue("--grid").trim() || "rgba(255,255,255,0.08)";

    const pointer = {
      x: 0,
      y: 0,
      active: false,
    };

    let width = 0;
    let height = 0;
    let frameId = 0;
    let resizeObserver: ResizeObserver | null = null;
    let isPaused = false;

    function setCanvasSize() {
      width = wrapElement.clientWidth;
      height = wrapElement.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvasElement.width = Math.max(1, Math.floor(width * dpr));
      canvasElement.height = Math.max(1, Math.floor(height * dpr));
      canvasElement.style.width = `${width}px`;
      canvasElement.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
    }

    function pointerMix(x: number, y: number) {
      if (!pointer.active) {
        return 0;
      }

      const dx = pointer.x - x;
      const dy = pointer.y - y;
      return Math.max(0, 1 - Math.hypot(dx, dy) / 240);
    }

    function pointAt(
      normalizedX: number,
      normalizedY: number,
      time: number,
      variant: number,
    ): Point {
      const baseX = normalizedX * width;
      const baseY = normalizedY * height;
      const scale = variant === 0 ? 1 : 1.18;
      const waveX =
        Math.sin(normalizedY * (9.6 + variant) + time * (0.66 + variant * 0.08)) *
          waveAmplitude *
          0.48 +
        Math.cos(normalizedX * 5.4 - time * 0.34) * waveAmplitude * 0.2;
      const waveY =
        Math.sin(normalizedX * (7.2 + variant * 0.8) - time * (0.54 + variant * 0.04)) *
          waveAmplitude *
          scale +
        Math.cos((normalizedX + normalizedY) * 6.8 + time * 0.26) *
          waveAmplitude *
          0.26;
      const influence = pointerMix(baseX, baseY) * interactionStrength;

      return {
        x: baseX + waveX + (pointer.x - baseX) * influence * 0.12,
        y: baseY + waveY + (pointer.y - baseY) * influence * 0.12,
      };
    }

    function drawHighlightedPath(
      points: Point[],
      travel: number,
      highlightColor: string,
      alpha: number,
      lineWidth: number,
    ) {
      const segmentCount = points.length - 1;
      for (let index = 0; index < segmentCount; index += 1) {
        const t0 = index / segmentCount;
        const t1 = (index + 1) / segmentCount;
        const segmentCenter = (t0 + t1) * 0.5;
        const delta = Math.abs(segmentCenter - travel);
        const wrappedDelta = Math.min(delta, 1 - delta);

        if (wrappedDelta > pulseLength) {
          continue;
        }

        const intensity = 1 - wrappedDelta / pulseLength;
        ctx.beginPath();
        ctx.moveTo(points[index].x, points[index].y);
        ctx.lineTo(points[index + 1].x, points[index + 1].y);
        ctx.lineCap = "round";
        ctx.strokeStyle = colorWithAlpha(highlightColor, alpha * intensity);
        ctx.lineWidth = lineWidth + intensity * 1.4;
        ctx.stroke();
      }
    }

    function drawFrame(timeMs: number) {
      const reducedMotion = motionQuery.matches;
      const time = reducedMotion ? 0 : timeMs * 0.001;
      const cycle = reducedMotion ? 0 : (timeMs % variationChangeInterval) / variationChangeInterval;
      const variant = Math.floor(timeMs / variationChangeInterval) % 2;
      const nextVariant = (variant + 1) % 2;
      const blend = smoothstep((cycle - 0.68) / 0.32);

      ctx.clearRect(0, 0, width, height);

      const verticalAlpha = reducedMotion ? 0.08 : 0.11;
      const horizontalAlpha = reducedMotion ? 0.1 : 0.13;
      const nodeAlpha = reducedMotion ? 0.12 : 0.18;

      for (let row = 0; row < rows; row += 1) {
        const points: Point[] = [];
        const normalizedY = rows === 1 ? 0 : row / (rows - 1);

        for (let col = 0; col < columns; col += 1) {
          const normalizedX = columns === 1 ? 0 : col / (columns - 1);
          const current = pointAt(normalizedX, normalizedY, time, variant);
          const next = pointAt(normalizedX, normalizedY, time, nextVariant);
          points.push({
            x: current.x + (next.x - current.x) * blend,
            y: current.y + (next.y - current.y) * blend,
          });
        }

        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (let index = 1; index < points.length; index += 1) {
          ctx.lineTo(points[index].x, points[index].y);
        }
        ctx.strokeStyle = colorWithAlpha(textSecondary, horizontalAlpha);
        ctx.lineWidth = 1.05;
        ctx.stroke();

        const travel = reducedMotion
          ? (row / Math.max(1, rows - 1)) * 0.82
          : (time * pulseSpeed + row * 0.11) % 1;
        const useAccent = (row / Math.max(1, rows - 1) + time * 0.03) % 1 < accentFrequency;
        drawHighlightedPath(
          points,
          travel,
          useAccent ? accentColor : textPrimary,
          useAccent ? 0.72 : 0.44,
          1.2,
        );
      }

      for (let col = 0; col < columns; col += 1) {
        const points: Point[] = [];
        const normalizedX = columns === 1 ? 0 : col / (columns - 1);

        for (let row = 0; row < rows; row += 1) {
          const normalizedY = rows === 1 ? 0 : row / (rows - 1);
          const current = pointAt(normalizedX, normalizedY, time, variant);
          const next = pointAt(normalizedX, normalizedY, time, nextVariant);
          points.push({
            x: current.x + (next.x - current.x) * blend,
            y: current.y + (next.y - current.y) * blend,
          });
        }

        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (let index = 1; index < points.length; index += 1) {
          ctx.lineTo(points[index].x, points[index].y);
        }
        ctx.strokeStyle = colorWithAlpha(gridColor, verticalAlpha);
        ctx.lineWidth = 0.9;
        ctx.stroke();

        if (col % 3 === 0) {
          const travel = reducedMotion
            ? (col / Math.max(1, columns - 1)) * 0.7
            : (time * pulseSpeed * 0.72 + col * 0.09) % 1;
          drawHighlightedPath(points, travel, textPrimary, 0.26, 0.82);
        }
      }

      for (let row = 0; row < rows; row += 2) {
        for (let col = row % 3; col < columns; col += 4) {
          const normalizedX = columns === 1 ? 0 : col / (columns - 1);
          const normalizedY = rows === 1 ? 0 : row / (rows - 1);
          const point = pointAt(normalizedX, normalizedY, time, variant);
          const pulse = reducedMotion ? 0.5 : (Math.sin(time * 1.8 + row + col * 0.7) + 1) * 0.5;
          const color = pulse > 0.62 ? accentColor : textPrimary;

          ctx.beginPath();
          ctx.arc(point.x, point.y, 1.1 + pulse * 1.8, 0, Math.PI * 2);
          ctx.fillStyle = colorWithAlpha(color, nodeAlpha * (0.6 + pulse * 0.8));
          ctx.fill();
        }
      }

      if (!reducedMotion && !isPaused) {
        frameId = window.requestAnimationFrame(drawFrame);
      }
    }

    function start() {
      if (frameId || isPaused) {
        return;
      }
      frameId = window.requestAnimationFrame(drawFrame);
    }

    function stop() {
      if (!frameId) {
        return;
      }
      window.cancelAnimationFrame(frameId);
      frameId = 0;
    }

    function handleVisibilityChange() {
      isPaused = document.visibilityState === "hidden";

      if (isPaused) {
        stop();
      } else if (motionQuery.matches) {
        drawFrame(performance.now());
      } else {
        start();
      }
    }

    function handlePointerMove(event: PointerEvent) {
      const bounds = wrapElement.getBoundingClientRect();
      pointer.active =
        event.clientX >= bounds.left &&
        event.clientX <= bounds.right &&
        event.clientY >= bounds.top &&
        event.clientY <= bounds.bottom;

      if (!pointer.active) {
        return;
      }

      pointer.x = event.clientX - bounds.left;
      pointer.y = event.clientY - bounds.top;
    }

    function clearPointer() {
      pointer.active = false;
    }

    function handleMotionChange() {
      stop();
      drawFrame(performance.now());

      if (!motionQuery.matches && !isPaused) {
        start();
      }
    }

    setCanvasSize();
    drawFrame(performance.now());

    if (!motionQuery.matches) {
      start();
    }

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        setCanvasSize();
        drawFrame(performance.now());
      });
      resizeObserver.observe(wrapElement);
    } else {
      window.addEventListener("resize", setCanvasSize);
    }

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerup", clearPointer, { passive: true });
    window.addEventListener("pointercancel", clearPointer, { passive: true });
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      stop();
      resizeObserver?.disconnect();
      window.removeEventListener("resize", setCanvasSize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", clearPointer);
      window.removeEventListener("pointercancel", clearPointer);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, [
    accentFrequency,
    columns,
    interactionStrength,
    pulseLength,
    pulseSpeed,
    rows,
    variationChangeInterval,
    waveAmplitude,
  ]);

  return (
    <div ref={wrapRef} className={`lattice-field-layer ${className}`.trim()} aria-hidden="true">
      <canvas ref={canvasRef} className="lattice-field-layer__canvas" />
    </div>
  );
}
