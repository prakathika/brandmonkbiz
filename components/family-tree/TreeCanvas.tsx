"use client";

import { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import { characters, relationships, treeDimensions, type FamilyTreeCharacter } from "@/data/familyTree";
import CharacterNode from "./CharacterNode";
import RelationshipLines from "./RelationshipLines";
import TreeControls from "./TreeControls";

const NODE_WIDTH = 150;
const NODE_HEIGHT = 236;
const MIN_SCALE = 0.3;
const MAX_SCALE = 1.35;

type Camera = { x: number; y: number; scale: number };
type Point = { x: number; y: number };
type DragGesture = {
  pointerId: number;
  x: number;
  y: number;
  cameraX: number;
  cameraY: number;
  startScale: number;
  focalX: number;
  focalY: number;
  worldX: number;
  worldY: number;
  targetId: string | null;
  mode: "pending" | "pan" | "zoom";
};

interface TreeCanvasProps {
  selectedId: string | null;
  onSelect: (character: FamilyTreeCharacter) => void;
}

export default function TreeCanvas({ selectedId, onSelect }: TreeCanvasProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<Camera>({ x: 0, y: 0, scale: 0.5 });
  const targetCameraRef = useRef<Camera>({ x: 0, y: 0, scale: 0.5 });
  const cameraTickerRef = useRef<((time: number, deltaTime: number) => void) | null>(null);
  const tickerActiveRef = useRef(false);
  const smoothingRef = useRef(140);
  const reducedMotionRef = useRef(false);
  const pointersRef = useRef(new Map<number, Point>());
  const dragRef = useRef<DragGesture | null>(null);
  const pinchRef = useRef<{ distance: number; scale: number; worldX: number; worldY: number } | null>(null);
  const movedRef = useRef(false);
  const introPlayedRef = useRef(false);

  const renderCamera = useCallback(() => {
    if (stageRef.current) {
      const { x, y, scale } = cameraRef.current;
      gsap.set(stageRef.current, { x, y, scale, force3D: true, transformOrigin: "0 0" });
    }
  }, []);

  const cameraTick = useCallback((_: number, deltaTime: number) => {
    const camera = cameraRef.current;
    const target = targetCameraRef.current;
    const alpha = reducedMotionRef.current ? 1 : 1 - Math.exp(-deltaTime / smoothingRef.current);
    camera.x += (target.x - camera.x) * alpha;
    camera.y += (target.y - camera.y) * alpha;
    camera.scale += (target.scale - camera.scale) * alpha;

    const settled = Math.abs(target.x - camera.x) < 0.02 && Math.abs(target.y - camera.y) < 0.02 && Math.abs(target.scale - camera.scale) < 0.0002;
    if (settled) {
      camera.x = target.x;
      camera.y = target.y;
      camera.scale = target.scale;
      if (cameraTickerRef.current) gsap.ticker.remove(cameraTickerRef.current);
      tickerActiveRef.current = false;
    }
    renderCamera();
  }, [renderCamera]);

  const animateCamera = useCallback((next: Partial<Camera>, duration = 0.5) => {
    Object.assign(targetCameraRef.current, next);
    smoothingRef.current = Math.max(48, duration * 260);
    if (reducedMotionRef.current) {
      Object.assign(cameraRef.current, targetCameraRef.current);
      renderCamera();
      return;
    }
    if (!tickerActiveRef.current) {
      tickerActiveRef.current = true;
      gsap.ticker.add(cameraTick);
    }
  }, [cameraTick, renderCamera]);

  useEffect(() => {
    cameraTickerRef.current = cameraTick;
    return () => {
      gsap.ticker.remove(cameraTick);
      cameraTickerRef.current = null;
      tickerActiveRef.current = false;
    };
  }, [cameraTick]);

  const zoomAt = useCallback((factor: number, focalX?: number, focalY?: number) => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const { width, height } = viewport.getBoundingClientRect();
    const cx = focalX ?? width / 2;
    const cy = focalY ?? height / 2;
    const camera = targetCameraRef.current;
    const scale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, camera.scale * factor));
    const worldX = (cx - camera.x) / camera.scale;
    const worldY = (cy - camera.y) / camera.scale;
    animateCamera({ x: cx - worldX * scale, y: cy - worldY * scale, scale }, 0.72);
  }, [animateCamera]);

  const resetCamera = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const { width, height } = viewport.getBoundingClientRect();
    const scale = Math.min(0.78, Math.max(0.5, Math.min((width * 0.92) / treeDimensions.width, (height * 0.82) / treeDimensions.height)));
    animateCamera({
      scale,
      x: width / 2 - (treeDimensions.width * scale) / 2,
      y: height / 2 - (treeDimensions.height * scale) / 2,
    }, 1.4);
  }, [animateCamera]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const resize = () => {
      const { width, height } = viewport.getBoundingClientRect();
      const scale = Math.min(0.78, Math.max(0.5, Math.min((width * 0.92) / treeDimensions.width, (height * 0.82) / treeDimensions.height)));
      cameraRef.current = {
        scale,
        x: width / 2 - (treeDimensions.width * scale) / 2,
        y: height / 2 - (treeDimensions.height * scale) / 2,
      };
      Object.assign(targetCameraRef.current, cameraRef.current);
      renderCamera();
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(viewport);

    const paths = Array.from(viewport.querySelectorAll<SVGPathElement>(".tree-relationship-path"));
    const nodes = Array.from(viewport.querySelectorAll<HTMLElement>(".tree-character-node"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    reducedMotionRef.current = reducedMotion;

    if (reducedMotion) {
      gsap.set(paths, { strokeDashoffset: 0, opacity: 0.54 });
      gsap.set(nodes, { autoAlpha: 1, scale: 1 });
    } else if (!introPlayedRef.current) {
      introPlayedRef.current = true;
      paths.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length, opacity: 0.15 });
      });
      gsap.set(nodes, { autoAlpha: 0, scale: 0.95, transformOrigin: "50% 50%" });
      const intro = gsap.timeline({ delay: 0.45 });
      intro.to(paths, { strokeDashoffset: 0, opacity: 0.55, duration: 1.7, stagger: 0.055, ease: "power2.inOut" });
      intro.to(nodes, { autoAlpha: 1, scale: 1, duration: 0.75, stagger: 0.075, ease: "power2.out" }, "-=0.9");
      return () => {
        intro.kill();
        observer.disconnect();
        gsap.ticker.remove(cameraTick);
        tickerActiveRef.current = false;
      };
    }

    return () => {
      observer.disconnect();
      if (cameraTickerRef.current) gsap.ticker.remove(cameraTickerRef.current);
      tickerActiveRef.current = false;
    };
  }, [cameraTick, renderCamera]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const selected = selectedId ? characters.find((character) => character.id === selectedId) : null;
    const relatedIds = new Set<string>();
    if (selected) {
      relatedIds.add(selected.id);
      relationships.forEach(({ source, target }) => {
        if (source === selected.id) relatedIds.add(target);
        if (target === selected.id) relatedIds.add(source);
      });
    }

    viewport.querySelectorAll<HTMLElement>(".tree-character-node").forEach((node) => {
      const id = node.dataset.treeCharacter;
      const isSelected = id === selectedId;
      const isRelated = !selected || (id ? relatedIds.has(id) : false);
      gsap.to(node, {
        opacity: isSelected ? 1 : isRelated ? 0.82 : 0.18,
        filter: isRelated ? "brightness(1)" : "brightness(0.45)",
        scale: isSelected ? 1.04 : 1,
        duration: 0.7,
        ease: "power2.out",
        overwrite: "auto",
      });
    });

    viewport.querySelectorAll<SVGPathElement>(".tree-relationship-path").forEach((path) => {
      const isConnected = selectedId && (path.dataset.source === selectedId || path.dataset.target === selectedId);
      gsap.to(path, {
        opacity: selectedId ? (isConnected ? 0.95 : 0.09) : 0.55,
        stroke: isConnected ? "#c6b58e" : path.dataset.type === "partner" ? "#b5a787" : "#ded8cc",
        strokeWidth: isConnected ? 1.8 : path.dataset.type === "partner" ? 1.25 : 1,
        duration: 0.7,
        ease: "power2.out",
        overwrite: "auto",
      });
    });
  }, [selectedId]);

  useEffect(() => {
    if (!selectedId) return;
    const selected = characters.find((character) => character.id === selectedId);
    const viewport = viewportRef.current;
    if (!selected || !viewport) return;

    const { width, height } = viewport.getBoundingClientRect();
    const scale = Math.max(targetCameraRef.current.scale, 0.76);
    animateCamera({
      scale,
      x: width * 0.52 - (selected.position.x + NODE_WIDTH / 2) * scale,
      y: height * 0.47 - (selected.position.y + NODE_HEIGHT * 0.42) * scale,
    }, 1.25);
  }, [selectedId, animateCamera]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "touch") event.preventDefault();
    if (parallaxRef.current) gsap.set(parallaxRef.current, { x: 0, y: 0 });
    const atmosphere = event.currentTarget.closest("#family-tree")?.querySelector(".tree-atmosphere");
    if (atmosphere) gsap.set(atmosphere, { x: 0, y: 0 });
    event.currentTarget.setPointerCapture(event.pointerId);
    const firstPointer = pointersRef.current.size === 0;
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (firstPointer) {
      movedRef.current = false;
      const target = (event.target as HTMLElement).closest<HTMLElement>("[data-tree-character]");
      const rect = event.currentTarget.getBoundingClientRect();
      const focalX = event.clientX - rect.left;
      const focalY = event.clientY - rect.top;
      const camera = targetCameraRef.current;
      dragRef.current = {
        pointerId: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        cameraX: camera.x,
        cameraY: camera.y,
        startScale: camera.scale,
        focalX,
        focalY,
        worldX: (focalX - camera.x) / camera.scale,
        worldY: (focalY - camera.y) / camera.scale,
        targetId: target?.dataset.treeCharacter ?? null,
        mode: "pending",
      };
    } else {
      movedRef.current = true;
      dragRef.current = null;
    }

    if (pointersRef.current.size === 2) {
      const points = Array.from(pointersRef.current.values());
      const centerX = (points[0].x + points[1].x) / 2;
      const centerY = (points[0].y + points[1].y) / 2;
      const rect = event.currentTarget.getBoundingClientRect();
      const localX = centerX - rect.left;
      const localY = centerY - rect.top;
      const dx = points[0].x - points[1].x;
      const dy = points[0].y - points[1].y;
      const camera = targetCameraRef.current;
      pinchRef.current = {
        distance: Math.hypot(dx, dy),
        scale: camera.scale,
        worldX: (localX - camera.x) / camera.scale,
        worldY: (localY - camera.y) / camera.scale,
      };
    }
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const atmosphere = event.currentTarget.closest("#family-tree")?.querySelector(".tree-atmosphere");
    if (event.pointerType === "mouse" && pointersRef.current.size === 0 && atmosphere) {
      const bounds = event.currentTarget.getBoundingClientRect();
      const dx = (event.clientX - bounds.left) / bounds.width - 0.5;
      const dy = (event.clientY - bounds.top) / bounds.height - 0.5;
      gsap.to(atmosphere, { x: dx * -8, y: dy * -6, duration: 1.2, ease: "power2.out", overwrite: "auto" });
      if (parallaxRef.current) {
        gsap.to(parallaxRef.current, { x: dx * -24, y: dy * -16, duration: 0.9, ease: "power2.out", overwrite: "auto" });
      }
    }

    if (!pointersRef.current.has(event.pointerId)) return;
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (pointersRef.current.size >= 2 && pinchRef.current) {
      const points = Array.from(pointersRef.current.values()).slice(0, 2);
      const centerX = (points[0].x + points[1].x) / 2;
      const centerY = (points[0].y + points[1].y) / 2;
      const rect = event.currentTarget.getBoundingClientRect();
      const localX = centerX - rect.left;
      const localY = centerY - rect.top;
      const distance = Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y);
      const scale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, pinchRef.current.scale * (distance / pinchRef.current.distance)));
      animateCamera({ scale, x: localX - pinchRef.current.worldX * scale, y: localY - pinchRef.current.worldY * scale }, 0.24);
      movedRef.current = true;
      return;
    }

    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 7) movedRef.current = true;
    if (!movedRef.current) return;

    if (drag.mode === "pending") {
      drag.mode = Math.abs(dy) > Math.abs(dx) * 1.15 ? "zoom" : "pan";
    }
    if (drag.mode === "zoom") {
      const scale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, drag.startScale * Math.exp(dy * 0.0023)));
      animateCamera({ scale, x: drag.focalX - drag.worldX * scale, y: drag.focalY - drag.worldY * scale }, 0.2);
    } else {
      animateCamera({ x: drag.cameraX + dx, y: drag.cameraY + dy, scale: targetCameraRef.current.scale }, 0.2);
    }
  };

  const handlePointerLeave = () => {
    if (pointersRef.current.size > 0) return;
    if (parallaxRef.current) gsap.to(parallaxRef.current, { x: 0, y: 0, duration: 1, ease: "power2.out", overwrite: "auto" });
    const atmosphere = viewportRef.current?.closest("#family-tree")?.querySelector(".tree-atmosphere");
    if (atmosphere) gsap.to(atmosphere, { x: 0, y: 0, duration: 1.2, ease: "power2.out", overwrite: "auto" });
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    pointersRef.current.delete(event.pointerId);
    if (event.type !== "pointercancel" && drag?.pointerId === event.pointerId && !movedRef.current && drag.targetId) {
      const character = characters.find((item) => item.id === drag.targetId);
      if (character) onSelect(character);
    }
    if (pointersRef.current.size < 2) pinchRef.current = null;
    dragRef.current = null;
  };

  const handleWheel = useCallback((event: WheelEvent) => {
    if (!event.ctrlKey) return;
    event.preventDefault();
    const rect = viewportRef.current?.getBoundingClientRect();
    if (!rect) return;
    const factor = Math.max(0.78, Math.min(1.28, Math.exp(-event.deltaY * 0.0012)));
    zoomAt(factor, event.clientX - rect.left, event.clientY - rect.top);
  }, [zoomAt]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    viewport.addEventListener("wheel", handleWheel, { passive: false });
    return () => viewport.removeEventListener("wheel", handleWheel);
  }, [handleWheel]);

  return (
    <>
      <div
        ref={viewportRef}
        className="tree-viewport absolute inset-0 z-[1] overflow-hidden [touch-action:pan-y]"
        data-family-tree-canvas
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onDoubleClick={() => resetCamera()}
        role="application"
        aria-label="Interactive family tree. Drag to explore, use the wheel or pinch to zoom, and select a person for details."
      >
        <div ref={stageRef} className="tree-stage absolute left-0 top-0 z-[1]" style={{ width: treeDimensions.width, height: treeDimensions.height }}>
          <div ref={parallaxRef} className="absolute inset-0">
            <RelationshipLines characters={characters} relationships={relationships} />
            {characters.map((character) => (
              <CharacterNode
                key={character.id}
                character={character}
                selected={selectedId === character.id}
                onSelect={onSelect}
              />
            ))}
          </div>
        </div>
      </div>
      <TreeControls onZoomIn={() => zoomAt(1.2)} onZoomOut={() => zoomAt(0.84)} onReset={resetCamera} />
    </>
  );
}
