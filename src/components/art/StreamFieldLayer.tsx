"use client";

import { useEffect, useRef } from "react";

type StreamFieldLayerProps = {
  className?: string;
  streamCount?: number;
  trailFade?: number;
  speed?: number;
  highlightFrequency?: number;
  interactionStrength?: number;
  variationChangeInterval?: number;
};

type Stream = {
  x: number;
  y: number;
  px: number;
  py: number;
  vx: number;
  vy: number;
  life: number;
  seed: number;
  phase: number;
  width: number;
};

const POINTER_RADIUS = 220;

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

function createStream(width: number, height: number, fromTop = false): Stream {
  const seed = Math.random();
  const x = Math.random() * width;
  const y = fromTop ? Math.random() * height * 0.28 : Math.random() * height;

  return {
    x,
    y,
    px: x,
    py: y,
    vx: 0,
    vy: 0,
    life: 160 + Math.random() * 180,
    seed,
    phase: Math.random() * Math.PI * 2,
    width: 1.1 + seed * 1.7,
  };
}

function getAttractors(variation: number) {
  if (variation % 2 === 0) {
    return [
      { x: 0.16, y: 0.7, spin: 1 },
      { x: 0.48, y: 0.72, spin: -1 },
      { x: 0.78, y: 0.68, spin: 1 },
      { x: 0.94, y: 0.72, spin: -1 },
    ];
  }

  return [
    { x: 0.12, y: 0.66, spin: -1 },
    { x: 0.4, y: 0.74, spin: 1 },
    { x: 0.67, y: 0.7, spin: -1 },
    { x: 0.9, y: 0.67, spin: 1 },
  ];
}

export function StreamFieldLayer({
  className = "",
  streamCount = 220,
  trailFade = 0.048,
  speed = 1.1,
  highlightFrequency = 0.34,
  interactionStrength = 0.2,
  variationChangeInterval = 11000,
}: StreamFieldLayerProps) {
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
    const textPrimary =
      styles.getPropertyValue("--text-primary").trim() || "rgb(245,245,245)";
    const textSecondary =
      styles.getPropertyValue("--text-secondary").trim() || "rgba(245,245,245,0.78)";
    const accentColor = styles.getPropertyValue("--accent").trim() || "#FFAB00";

    const pointer = {
      x: 0,
      y: 0,
      active: false,
    };

    const streams: Stream[] = [];

    let width = 0;
    let height = 0;
    let frameId = 0;
    let lastFrameTime = 0;
    let isPaused = false;
    let streamLimit = 0;
    let resizeObserver: ResizeObserver | null = null;

    function shouldAnimate() {
      return !motionQuery.matches;
    }

    function resetCanvas() {
      width = wrapElement.clientWidth;
      height = wrapElement.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvasElement.width = Math.max(1, Math.floor(width * dpr));
      canvasElement.height = Math.max(1, Math.floor(height * dpr));
      canvasElement.style.width = `${width}px`;
      canvasElement.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const areaRatio = clamp((width * height) / (1440 * 900), 0.42, 1);
      streamLimit = !shouldAnimate()
        ? Math.max(34, Math.floor(streamCount * 0.22 * areaRatio))
        : Math.max(88, Math.floor(streamCount * areaRatio));

      streams.length = 0;
      for (let index = 0; index < streamLimit; index += 1) {
        streams.push(createStream(width, height, index < streamLimit * 0.4));
      }

      ctx.clearRect(0, 0, width, height);
    }

    function pointerInfluence(x: number, y: number) {
      if (!pointer.active) {
        return 0;
      }

      const dx = pointer.x - x;
      const dy = pointer.y - y;
      return Math.max(0, 1 - Math.hypot(dx, dy) / POINTER_RADIUS);
    }

    function getDirection(x: number, y: number, elapsedMs: number) {
      const ux = width > 0 ? x / width : 0;
      const uy = height > 0 ? y / height : 0;
      const cycleProgress = (elapsedMs % variationChangeInterval) / variationChangeInterval;
      const variation = Math.floor(elapsedMs / variationChangeInterval) % 2;
      const nextVariation = (variation + 1) % 2;
      const blend = smoothstep((cycleProgress - 0.68) / 0.32);
      const time = elapsedMs * 0.001;

      function fieldVector(activeVariation: number) {
        const ridge =
          Math.sin(uy * (11.5 + activeVariation * 1.1) + ux * 5.8 + time * 0.85) * 0.44 +
          Math.cos(ux * (6.8 - activeVariation * 0.4) - time * 0.42) * 0.28;

        let vx = 0.92 + ridge;
        let vy =
          Math.sin(ux * (6.6 + activeVariation) - uy * 2.8 - time * 0.54) * 0.2 +
          Math.cos(uy * 8.6 + time * 0.31) * 0.12;

        for (const attractor of getAttractors(activeVariation)) {
          const dx = ux - attractor.x;
          const dy = uy - attractor.y;
          const distSq = dx * dx + dy * dy + 0.0024;
          const swirl = (0.0046 * attractor.spin) / distSq;

          vx += -dy * swirl;
          vy += dx * swirl;
          vy += (0.0007 * attractor.spin) / (Math.abs(dy) + 0.11);
        }

        return { vx, vy };
      }

      const current = fieldVector(variation);
      const next = fieldVector(nextVariation);
      let vx = current.vx + (next.vx - current.vx) * blend;
      let vy = current.vy + (next.vy - current.vy) * blend;

      const pull = pointerInfluence(x, y);
      if (pull > 0) {
        const dx = pointer.x - x;
        const dy = pointer.y - y;
        vx += dx * 0.0024 * pull * interactionStrength;
        vy += dy * 0.0024 * pull * interactionStrength;
      }

      return Math.atan2(vy, vx);
    }

    function recycleStream(stream: Stream, fromTop = true) {
      const replacement = createStream(width, height, fromTop);
      stream.x = replacement.x;
      stream.y = replacement.y;
      stream.px = replacement.px;
      stream.py = replacement.py;
      stream.vx = replacement.vx;
      stream.vy = replacement.vy;
      stream.life = replacement.life;
      stream.seed = replacement.seed;
      stream.phase = replacement.phase;
      stream.width = replacement.width;
    }

    function drawStaticFrame() {
      ctx.clearRect(0, 0, width, height);
      const seedTime = performance.now();

      for (let index = 0; index < Math.max(22, Math.floor(streamLimit * 0.6)); index += 1) {
        let x = Math.random() * width;
        let y = Math.random() * height;
        const pulse = Math.random();
        const lineWidth = 0.9 + pulse * 1.9;
        const highlightThreshold = 1 - highlightFrequency;

        for (let step = 0; step < 46; step += 1) {
          const angle = getDirection(x, y, seedTime + step * 28);
          const stepSize = speed * (1.1 + pulse * 0.7);
          const nextX = x + Math.cos(angle) * stepSize * 2.2;
          const nextY = y + Math.sin(angle) * stepSize * 2.2;
          const energy = (Math.sin(step * 0.56 + pulse * 12) + 1) * 0.5;

          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(nextX, nextY);
          ctx.lineCap = "round";
          ctx.strokeStyle = colorWithAlpha(textSecondary, 0.09 + energy * 0.05);
          ctx.lineWidth = lineWidth;
          ctx.stroke();

          if (energy > highlightThreshold) {
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(nextX, nextY);
            ctx.lineCap = "round";
            ctx.strokeStyle = colorWithAlpha(
              energy > 0.88 ? accentColor : textPrimary,
              0.34 + energy * 0.28,
            );
            ctx.lineWidth = lineWidth + 0.9;
            ctx.stroke();
          }

          x = nextX;
          y = nextY;

          if (x < -48 || x > width + 48 || y < -48 || y > height + 48) {
            break;
          }
        }
      }
    }

    function renderFrame(frameTime: number) {
      if (!shouldAnimate()) {
        drawStaticFrame();
        frameId = 0;
        return;
      }

      if (!lastFrameTime) {
        lastFrameTime = frameTime;
      }

      const delta = clamp((frameTime - lastFrameTime) / 16.67, 0.65, 1.5);
      lastFrameTime = frameTime;

      ctx.save();
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = `rgba(0, 0, 0, ${trailFade})`;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();

      for (const stream of streams) {
        stream.px = stream.x;
        stream.py = stream.y;

        const angle = getDirection(stream.x, stream.y, frameTime);
        const velocity = speed * (0.92 + stream.seed * 0.8);

        stream.vx = stream.vx * 0.82 + Math.cos(angle) * velocity * 0.32 * delta;
        stream.vy = stream.vy * 0.82 + Math.sin(angle) * velocity * 0.32 * delta;
        stream.x += stream.vx;
        stream.y += stream.vy;
        stream.life -= delta;

        const pulse = (Math.sin(frameTime * 0.005 + stream.phase + stream.seed * 18) + 1) * 0.5;
        const highlight = pulse > 1 - highlightFrequency;
        const baseAlpha = 0.08 + pulse * 0.08;

        ctx.beginPath();
        ctx.moveTo(stream.px, stream.py);
        ctx.lineTo(stream.x, stream.y);
        ctx.lineCap = "round";
        ctx.strokeStyle = colorWithAlpha(textSecondary, baseAlpha);
        ctx.lineWidth = stream.width;
        ctx.stroke();

        if (highlight) {
          ctx.beginPath();
          ctx.moveTo(stream.px, stream.py);
          ctx.lineTo(stream.x, stream.y);
          ctx.lineCap = "round";
          ctx.strokeStyle = colorWithAlpha(
            pulse > 0.86 ? accentColor : textPrimary,
            0.32 + pulse * 0.4,
          );
          ctx.lineWidth = stream.width + 1.05;
          ctx.stroke();
        }

        const outOfBounds =
          stream.x < -64 ||
          stream.x > width + 64 ||
          stream.y < -64 ||
          stream.y > height + 64;

        if (outOfBounds || stream.life <= 0) {
          recycleStream(stream, true);
        }
      }

      frameId = window.requestAnimationFrame(renderFrame);
    }

    function start() {
      if (frameId || isPaused) {
        return;
      }

      lastFrameTime = 0;
      frameId = window.requestAnimationFrame(renderFrame);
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
      } else if (!shouldAnimate()) {
        drawStaticFrame();
      } else {
        start();
      }
    }

    function handlePointerMove(event: PointerEvent) {
      const bounds = wrapElement.getBoundingClientRect();
      const inside =
        event.clientX >= bounds.left &&
        event.clientX <= bounds.right &&
        event.clientY >= bounds.top &&
        event.clientY <= bounds.bottom;

      pointer.active = inside;

      if (!inside) {
        return;
      }

      pointer.x = event.clientX - bounds.left;
      pointer.y = event.clientY - bounds.top;
    }

    function clearPointer() {
      pointer.active = false;
    }

    function handleMotionChange() {
      resetCanvas();

      if (!shouldAnimate()) {
        stop();
        drawStaticFrame();
      } else if (!isPaused) {
        start();
      }
    }

    resetCanvas();

    if (!shouldAnimate()) {
      drawStaticFrame();
    } else {
      start();
    }

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        resetCanvas();
        if (!shouldAnimate()) {
          drawStaticFrame();
        }
      });
      resizeObserver.observe(wrapElement);
    } else {
      window.addEventListener("resize", resetCanvas);
    }

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerup", clearPointer, { passive: true });
    window.addEventListener("pointercancel", clearPointer, { passive: true });
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      stop();
      resizeObserver?.disconnect();
      window.removeEventListener("resize", resetCanvas);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", clearPointer);
      window.removeEventListener("pointercancel", clearPointer);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, [
    highlightFrequency,
    interactionStrength,
    speed,
    streamCount,
    trailFade,
    variationChangeInterval,
  ]);

  return (
    <div ref={wrapRef} className={`stream-field-layer ${className}`.trim()} aria-hidden="true">
      <canvas ref={canvasRef} className="stream-field-layer__canvas" />
    </div>
  );
}
