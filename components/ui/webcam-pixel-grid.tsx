"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";

interface WebcamPixelGridProps {
  gridCols?: number;
  gridRows?: number;
  maxElevation?: number;
  motionSensitivity?: number;
  elevationSmoothing?: number;
  colorMode?: "webcam" | "grayscale" | "custom";
  backgroundColor?: string;
  mirror?: boolean;
  gapRatio?: number;
  invertColors?: boolean;
  darken?: number;
  borderColor?: string;
  borderOpacity?: number;
  className?: string;
  onWebcamReady?: () => void;
  onWebcamError?: (err: Error) => void;
}

export function WebcamPixelGrid({
  gridCols = 60,
  gridRows = 40,
  maxElevation = 50,
  motionSensitivity = 0.25,
  elevationSmoothing = 0.2,
  colorMode = "webcam",
  backgroundColor = "#030303",
  mirror = true,
  gapRatio = 0.05,
  invertColors = false,
  darken = 0.6,
  borderColor = "#ffffff",
  borderOpacity = 0.06,
  className = "",
  onWebcamReady,
  onWebcamError,
}: WebcamPixelGridProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isReady, setIsReady] = useState(false);
  const prevFrameRef = useRef<Uint8ClampedArray | null>(null);
  const elevationsRef = useRef<Float32Array | null>(null);
  const rafRef = useRef<number>(0);
  const isMountedRef = useRef(true);

  const totalCells = gridCols * gridRows;

  const getCellColor = useCallback(
    (r: number, g: number, b: number) => {
      if (colorMode === "grayscale") {
        const gray = Math.round(0.299 * r + 0.587 * g + 0.114 * b);
        return [gray, gray, gray] as const;
      }
      if (invertColors) {
        return [255 - r, 255 - g, 255 - b] as const;
      }
      return [
        Math.round(r * (1 - darken)),
        Math.round(g * (1 - darken)),
        Math.round(b * (1 - darken)),
      ] as const;
    },
    [colorMode, invertColors, darken]
  );

  useEffect(() => {
    isMountedRef.current = true;
    elevationsRef.current = new Float32Array(totalCells).fill(0);

    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    // Setup offscreen video
    const video = document.createElement("video");
    videoRef.current = video;
    video.autoplay = true;
    video.playsInline = true;
    video.muted = true;
    video.style.position = "fixed";
    video.style.top = "-9999px";
    video.style.left = "-9999px";
    video.style.width = "1px";
    video.style.height = "1px";
    video.style.opacity = "0";
    video.style.pointerEvents = "none";
    document.body.appendChild(video);

    const offscreen = document.createElement("canvas");
    const offCtx = offscreen.getContext("2d", { willReadFrequently: true });

    navigator.mediaDevices
      .getUserMedia({ video: { width: { ideal: 640 }, height: { ideal: 480 } } })
      .then((stream) => {
        if (!isMountedRef.current) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        video.srcObject = stream;
        video.onloadedmetadata = () => {
          if (!isMountedRef.current) return;
          offscreen.width = gridCols;
          offscreen.height = gridRows;
          setIsReady(true);
          onWebcamReady?.();
        };
      })
      .catch((err) => {
        if (!isMountedRef.current) return;
        onWebcamError?.(err);
        console.error("Webcam error:", err);
      });

    function resizeCanvas() {
      if (!wrapper || !canvas) return;
      const rect = wrapper.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resizeCanvas();
    const ro = new ResizeObserver(resizeCanvas);
    ro.observe(wrapper);

    function processFrame() {
      if (!isMountedRef.current) return;

      const video = videoRef.current;
      if (!video || !offCtx || !ctx || !canvas) {
        rafRef.current = requestAnimationFrame(processFrame);
        return;
      }

      const w = canvas.width / (window.devicePixelRatio || 1);
      const h = canvas.height / (window.devicePixelRatio || 1);
      const cellW = w / gridCols;
      const cellH = h / gridRows;
      const gap = gapRatio;
      const drawW = cellW * (1 - gap);
      const drawH = cellH * (1 - gap);
      const elevScale = maxElevation / 100;

      ctx.clearRect(0, 0, w, h);

      if (video.readyState >= 2) {
        offCtx.drawImage(video, 0, 0, gridCols, gridRows);
        const frame = offCtx.getImageData(0, 0, gridCols, gridRows);
        const data = frame.data;
        const elevations = elevationsRef.current;
        if (!elevations) return;

        for (let i = 0; i < gridCols * gridRows; i++) {
          const r = data[i * 4];
          const g = data[i * 4 + 1];
          const b = data[i * 4 + 2];

          let motion = 0;
          if (prevFrameRef.current) {
            const pr = prevFrameRef.current[i * 4];
            const pg = prevFrameRef.current[i * 4 + 1];
            const pb = prevFrameRef.current[i * 4 + 2];
            motion = Math.abs(r - pr) + Math.abs(g - pg) + Math.abs(b - pb);
            motion = motion / 765;
          }

          const targetElevation = motion * maxElevation * (1 / motionSensitivity);
          elevations[i] += (targetElevation - elevations[i]) * elevationSmoothing;

          const [cr, cg, cb] = getCellColor(r, g, b);
          const elev = elevations[i];
          const alpha = Math.min(0.15 + elev * elevScale * 0.0085, borderOpacity + 0.02);

          const cx = (i % gridCols) * cellW + cellW / 2;
          const cy = Math.floor(i / gridCols) * cellH + cellH / 2;
          const offset = elev * elevScale;

          ctx.save();
          ctx.translate(cx, cy);
          if (mirror) ctx.scale(-1, 1);

          // Draw cell with elevation
          const dw = drawW + offset;
          const dh = drawH + offset;
          ctx.fillStyle = `rgb(${cr},${cg},${cb})`;
          ctx.fillRect(-dw / 2, -dh / 2, dw, dh);

          // Border
          ctx.strokeStyle = borderColor;
          ctx.globalAlpha = alpha;
          ctx.lineWidth = 0.5;
          ctx.strokeRect(-dw / 2, -dh / 2, dw, dh);
          ctx.globalAlpha = 1;

          ctx.restore();
        }

        if (!prevFrameRef.current || prevFrameRef.current.length !== data.length) {
          prevFrameRef.current = new Uint8ClampedArray(data);
        } else {
          prevFrameRef.current.set(data);
        }
      }

      rafRef.current = requestAnimationFrame(processFrame);
    }

    rafRef.current = requestAnimationFrame(processFrame);

    return () => {
      isMountedRef.current = false;
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      const stream = video.srcObject as MediaStream | null;
      stream?.getTracks().forEach((t) => t.stop());
      video.srcObject = null;
      video.pause();
      if (video.parentNode) video.parentNode.removeChild(video);
    };
  }, [
    gridCols,
    gridRows,
    maxElevation,
    motionSensitivity,
    elevationSmoothing,
    mirror,
    gapRatio,
    borderColor,
    borderOpacity,
    getCellColor,
    onWebcamReady,
    onWebcamError,
    totalCells,
  ]);

  return (
    <div
      ref={wrapperRef}
      className={className}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor,
        overflow: "hidden",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          display: "block",
        }}
      />
      {!isReady && (
        <div className="absolute inset-0 flex items-center justify-center text-white/40 text-sm z-10 pointer-events-none">
          Waiting for camera...
        </div>
      )}
    </div>
  );
}
