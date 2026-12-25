"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Globe2, MapPin, Minus, Plus, RotateCcw } from "lucide-react";
import { pagesW3 } from "@/data/pagesW3";
import {
  BRANCH_MAP_COORDS,
  MAP_HEIGHT,
  MAP_WIDTH,
  WORLD_BORDERS_PATH,
  WORLD_LAND_PATH,
} from "@/data/worldMapData";
import type { BranchItem, RegionKey, SiteDictionary } from "@/data/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { assetPath } from "@/lib/assetPath";
import { getImagePositionClass } from "@/lib/imagePosition";

interface InteractiveBranchesMapProps {
  dict: SiteDictionary;
}

interface ViewBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface MapCluster {
  id: string;
  x: number;
  y: number;
  items: BranchItem[];
}

const REGION_ORDER: RegionKey[] = ["all", "europe", "mena", "africa", "asia", "americas"];
const ASPECT_RATIO = MAP_WIDTH / MAP_HEIGHT;
const FULL_VIEW: ViewBox = { x: 0, y: 0, w: MAP_WIDTH, h: MAP_HEIGHT };
const MIN_VIEW_WIDTH = 180;
const MAX_VIEW_WIDTH = MAP_WIDTH;

function clampViewBox(vb: ViewBox): ViewBox {
  const w = Math.max(MIN_VIEW_WIDTH, Math.min(MAX_VIEW_WIDTH, vb.w));
  const h = w / ASPECT_RATIO;
  const x = Math.max(0, Math.min(MAP_WIDTH - w, vb.x));
  const y = Math.max(0, Math.min(MAP_HEIGHT - h, vb.y));
  return { x, y, w, h };
}

function getBranchCoord(branch: BranchItem): { x: number; y: number } {
  const exact = BRANCH_MAP_COORDS[branch.id];
  if (exact) return exact;
  return { x: (branch.mapX / 100) * MAP_WIDTH, y: (branch.mapY / 100) * MAP_HEIGHT };
}

function fitBranchesViewBox(branches: BranchItem[], minWidth = 240): ViewBox {
  if (branches.length === 0) return FULL_VIEW;
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;

  for (const b of branches) {
    const pt = getBranchCoord(b);
    if (pt.x < minX) minX = pt.x;
    if (pt.x > maxX) maxX = pt.x;
    if (pt.y < minY) minY = pt.y;
    if (pt.y > maxY) maxY = pt.y;
  }

  const padX = Math.max(46, (maxX - minX) * 0.35);
  const padTop = Math.max(58, (maxY - minY) * 0.55);
  const padBottom = Math.max(36, (maxY - minY) * 0.35);
  let targetW = Math.max(minWidth, maxX - minX + padX * 2);
  let targetH = Math.max(targetW / ASPECT_RATIO, maxY - minY + padTop + padBottom);
  targetW = targetH * ASPECT_RATIO;

  const cx = (minX + maxX) / 2;
  const cy = minY - padTop + targetH / 2;
  return clampViewBox({ x: cx - targetW / 2, y: cy - targetH / 2, w: targetW, h: targetH });
}

function TeardropPin({
  status,
  selected,
}: {
  status: BranchItem["status"];
  selected: boolean;
}) {
  const isHqOrFlagship = status === "hq" || status === "flagship";
  const isOffice = status === "office";

  const fill = isHqOrFlagship ? "#04218a" : isOffice ? "#051e77" : "#ffffff";
  const stroke = isHqOrFlagship || isOffice ? "#ffffff" : "#364da1";
  const dotFill = isHqOrFlagship || isOffice ? "#ffffff" : "#364da1";
  const strokeWidth = isHqOrFlagship || isOffice ? 1.8 : 2.3;

  return (
    <span
      className={`relative block transition-transform duration-200 ${
        selected ? "scale-[1.2]" : "group-hover:scale-[1.15]"
      }`}
    >
      {selected && (
        <span
          aria-hidden="true"
          className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-[26px] h-[26px] rounded-full border-2 border-brand-gold pointer-events-none"
        />
      )}
      <svg
        width="26"
        height="34"
        viewBox="0 0 28 36"
        className="block drop-shadow-[0_2px_5px_rgba(5,30,119,0.28)]"
        aria-hidden="true"
      >
        <path
          d="M14 2C7.37 2 2 7.37 2 14c0 8.5 12 20 12 20s12-11.5 12-20c0-6.63-5.37-12-12-12z"
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
        />
        <circle cx="14" cy="14" r="4.2" fill={dotFill} />
      </svg>
    </span>
  );
}

export function InteractiveBranchesMap({ dict }: InteractiveBranchesMapProps) {
  const isAr = dict.locale === "ar";
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  const content = pagesW3[dict.locale].branches;

  const [region, setRegion] = useState<RegionKey>("all");
  const [selectedId, setSelectedId] = useState<string>("cairo");
  const [viewBox, setViewBox] = useState<ViewBox>(FULL_VIEW);
  const [isDragging, setIsDragging] = useState(false);
  const [mapPxWidth, setMapPxWidth] = useState<number>(830);

  const canvasRef = useRef<HTMLDivElement>(null);
  const viewBoxRef = useRef<ViewBox>(FULL_VIEW);
  const animRef = useRef<number | null>(null);
  const dragRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    startY: number;
    startVb: ViewBox;
  }>({ active: false, pointerId: -1, startX: 0, startY: 0, startVb: FULL_VIEW });

  useEffect(() => {
    viewBoxRef.current = viewBox;
  }, [viewBox]);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width;
      if (w && w > 0) setMapPxWidth(w);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (animRef.current !== null) cancelAnimationFrame(animRef.current);
    };
  }, []);

  const animateToViewBox = useCallback((targetRaw: ViewBox, duration = 360) => {
    const target = clampViewBox(targetRaw);
    if (animRef.current !== null) {
      cancelAnimationFrame(animRef.current);
      animRef.current = null;
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || duration <= 0) {
      setViewBox(target);
      return;
    }

    const start = { ...viewBoxRef.current };
    const startTime = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      const ease = 1 - Math.pow(1 - t, 3);
      setViewBox({
        x: start.x + (target.x - start.x) * ease,
        y: start.y + (target.y - start.y) * ease,
        w: start.w + (target.w - start.w) * ease,
        h: start.h + (target.h - start.h) * ease,
      });
      if (t < 1) {
        animRef.current = requestAnimationFrame(step);
      } else {
        animRef.current = null;
      }
    };

    animRef.current = requestAnimationFrame(step);
  }, []);

  const filteredBranches = useMemo(() => {
    if (region === "all") return dict.branches;
    return dict.branches.filter((b) => b.region === region);
  }, [dict.branches, region]);

  const activeBranch = useMemo(() => {
    const found = filteredBranches.find((b) => b.id === selectedId);
    return found ?? filteredBranches[0] ?? dict.branches[0];
  }, [filteredBranches, selectedId, dict.branches]);

  const clusters = useMemo<MapCluster[]>(() => {
    // Cluster strictly by real screen-space pixel distance so markers stay crisp on both desktop & mobile
    const pxThreshold = mapPxWidth < 520 ? 30 : 40;
    const threshold = viewBox.w <= 230 ? 0 : pxThreshold * (viewBox.w / mapPxWidth);
    const points = filteredBranches.map((branch) => ({
      branch,
      ...getBranchCoord(branch),
    }));

    if (threshold === 0) {
      return points.map((p) => ({ id: p.branch.id, x: p.x, y: p.y, items: [p.branch] }));
    }

    const used = new Set<string>();
    const result: MapCluster[] = [];

    for (const pt of points) {
      if (used.has(pt.branch.id)) continue;
      used.add(pt.branch.id);
      const group = [pt];

      let added = true;
      while (added) {
        added = false;
        const cx = group.reduce((s, p) => s + p.x, 0) / group.length;
        const cy = group.reduce((s, p) => s + p.y, 0) / group.length;

        for (const candidate of points) {
          if (used.has(candidate.branch.id)) continue;
          const dist = Math.hypot(candidate.x - cx, candidate.y - cy);
          if (dist < threshold) {
            used.add(candidate.branch.id);
            group.push(candidate);
            added = true;
          }
        }
      }

      const avgX = group.reduce((s, p) => s + p.x, 0) / group.length;
      const avgY = group.reduce((s, p) => s + p.y, 0) / group.length;
      result.push({
        id: group.map((g) => g.branch.id).join("+"),
        x: avgX,
        y: avgY,
        items: group.map((g) => g.branch),
      });
    }

    return result;
  }, [filteredBranches, viewBox.w, mapPxWidth]);

  const handleRegionChange = (next: RegionKey) => {
    setRegion(next);
    const matching = next === "all" ? dict.branches : dict.branches.filter((b) => b.region === next);
    const preferred = matching.find((b) => b.id === "cairo") ?? matching[0];
    if (preferred) setSelectedId(preferred.id);

    if (next === "all") {
      animateToViewBox(FULL_VIEW);
    } else {
      animateToViewBox(fitBranchesViewBox(matching));
    }
  };

  const handleZoomBy = (factor: number) => {
    const cur = viewBoxRef.current;
    const nextW = Math.max(MIN_VIEW_WIDTH, Math.min(MAX_VIEW_WIDTH, cur.w * factor));
    const nextH = nextW / ASPECT_RATIO;
    const cx = cur.x + cur.w / 2;
    const cy = cur.y + cur.h / 2;
    animateToViewBox({ x: cx - nextW / 2, y: cy - nextH / 2, w: nextW, h: nextH }, 260);
  };

  const handleResetView = () => {
    animateToViewBox(FULL_VIEW);
  };

  const handleClusterClick = (cluster: MapCluster) => {
    const cur = viewBoxRef.current;
    let target = fitBranchesViewBox(cluster.items, 190);
    if (target.w >= cur.w * 0.85) {
      const forcedW = Math.max(MIN_VIEW_WIDTH, Math.min(cur.w * 0.48, 220));
      const forcedH = forcedW / ASPECT_RATIO;
      target = clampViewBox({
        x: cluster.x - forcedW / 2,
        y: cluster.y - forcedH / 2,
        w: forcedW,
        h: forcedH,
      });
    }
    animateToViewBox(target);
  };

  const handleRowSelect = (branch: BranchItem) => {
    setSelectedId(branch.id);
    const pt = getBranchCoord(branch);
    const cur = viewBoxRef.current;
    const cluster = clusters.find((c) => c.items.some((b) => b.id === branch.id));
    const inCluster = cluster && cluster.items.length > 1;
    const outOfView =
      pt.x < cur.x + 25 ||
      pt.x > cur.x + cur.w - 25 ||
      pt.y < cur.y + 25 ||
      pt.y > cur.y + cur.h - 25;

    if (inCluster || outOfView) {
      const nextW = inCluster ? Math.min(cur.w, 220) : cur.w;
      const nextH = nextW / ASPECT_RATIO;
      animateToViewBox({ x: pt.x - nextW / 2, y: pt.y - nextH / 2, w: nextW, h: nextH });
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    if (viewBoxRef.current.w >= MAX_VIEW_WIDTH - 2) return;
    if (animRef.current !== null) {
      cancelAnimationFrame(animRef.current);
      animRef.current = null;
    }
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startVb: { ...viewBoxRef.current },
    };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || dragRef.current.pointerId !== e.pointerId) return;
    const el = canvasRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = ((e.clientX - dragRef.current.startX) / rect.width) * dragRef.current.startVb.w;
    const dy = ((e.clientY - dragRef.current.startY) / rect.height) * dragRef.current.startVb.h;
    setViewBox(
      clampViewBox({
        x: dragRef.current.startVb.x - dx,
        y: dragRef.current.startVb.y - dy,
        w: dragRef.current.startVb.w,
        h: dragRef.current.startVb.h,
      })
    );
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragRef.current.pointerId !== e.pointerId) return;
    dragRef.current.active = false;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const canPan = viewBox.w < MAX_VIEW_WIDTH - 2;

  return (
    <div className="space-y-10">
      {/* Region Filter Chips */}
      <div className="bg-grey-10 border border-grey-30 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="font-label text-wordmark-blue">
            {isAr ? "تصفية الشبكة حسب الإقليم" : "Filter Network by Region"}
          </p>
          <p className="font-ui text-xs text-brand-grey" aria-live="polite">
            {isAr
              ? `عرض ${filteredBranches.length} من ${dict.branches.length} مركزاً ومكتباً`
              : `Showing ${filteredBranches.length} of ${dict.branches.length} hubs & offices`}
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label={isAr ? "المناطق" : "Regions"}>
          {REGION_ORDER.map((r) => {
            const active = region === r;
            return (
              <button
                key={r}
                type="button"
                aria-pressed={active}
                onClick={() => handleRegionChange(r)}
                className={`font-ui px-3.5 py-2 text-xs font-bold rounded-[2px] border hover:-translate-y-px transition-all duration-150 cursor-pointer ${
                  active
                    ? "bg-flag-blue text-paper border-flag-blue"
                    : "bg-paper text-wordmark-blue border-grey-30 hover:border-flag-blue"
                }`}
              >
                {content.regionLabels[r]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Natural Earth Vector World Map + Live Preview Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-3">
          {/* Keep dir="ltr" strictly on geographic canvas so West->East coordinates stay accurate */}
          <div
            ref={canvasRef}
            dir="ltr"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={`relative aspect-[25/13] w-full bg-[#F7F9FC] border border-grey-30 overflow-hidden select-none touch-none ${
              canPan ? (isDragging ? "cursor-grabbing" : "cursor-grab") : "cursor-default"
            }`}
            aria-label={isAr ? "خريطة الفروع العالمية التفاعلية" : "Interactive Global Branches Map"}
          >
            <svg
              viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.w} ${viewBox.h}`}
              className="w-full h-full block"
              aria-hidden="true"
            >
              {/* Dissolved Natural Earth landmass — EU.C.C.A Flag Blue 20% tint */}
              <path d={WORLD_LAND_PATH} fill="#CDD3E8" />
              {/* Crisp hairline international borders */}
              <path
                d={WORLD_BORDERS_PATH}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="0.7"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {/* Map Controls Toolbar (+ / - / Reset) */}
            <div className="absolute right-3 top-3 z-40 flex flex-col gap-1">
              <button
                type="button"
                onClick={() => handleZoomBy(0.65)}
                disabled={viewBox.w <= MIN_VIEW_WIDTH + 1}
                aria-label={isAr ? "تكبير الخريطة" : "Zoom in"}
                title={isAr ? "تكبير" : "Zoom in"}
                className="w-8 h-8 bg-paper border border-grey-30 text-wordmark-blue hover:border-flag-blue hover:bg-grey-10 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center rounded-[2px] shadow-xs transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleZoomBy(1 / 0.65)}
                disabled={viewBox.w >= MAX_VIEW_WIDTH - 1}
                aria-label={isAr ? "تصغير الخريطة" : "Zoom out"}
                title={isAr ? "تصغير" : "Zoom out"}
                className="w-8 h-8 bg-paper border border-grey-30 text-wordmark-blue hover:border-flag-blue hover:bg-grey-10 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center rounded-[2px] shadow-xs transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              {canPan && (
                <button
                  type="button"
                  onClick={handleResetView}
                  aria-label={isAr ? "إعادة ضبط عرض العالم" : "Reset world view"}
                  title={isAr ? "إعادة ضبط العرض" : "Reset view"}
                  className="w-8 h-8 bg-paper border border-grey-30 text-wordmark-blue hover:border-flag-blue hover:bg-grey-10 flex items-center justify-center rounded-[2px] shadow-xs transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Constant-Size Clusters & Teardrop Pins */}
            {clusters.map((cluster) => {
              const leftPct = ((cluster.x - viewBox.x) / viewBox.w) * 100;
              const topPct = ((cluster.y - viewBox.y) / viewBox.h) * 100;
              if (leftPct < -6 || leftPct > 106 || topPct < -8 || topPct > 108) {
                return null;
              }

              if (cluster.items.length > 1) {
                const hasSelected = cluster.items.some((b) => b.id === activeBranch.id);
                const firstRegion = cluster.items[0].region;
                const sameRegion = cluster.items.every((b) => b.region === firstRegion);
                const regionText = sameRegion ? content.regionLabels[firstRegion] : isAr ? "شبكة" : "Cluster";
                const tip = isAr
                  ? `${regionText} · ${cluster.items.length} مراكز — اضغط للتكبير`
                  : `${regionText} · ${cluster.items.length} hubs — Click to zoom`;

                return (
                  <button
                    key={cluster.id}
                    type="button"
                    onClick={() => handleClusterClick(cluster)}
                    title={tip}
                    aria-label={tip}
                    style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-wordmark-blue text-paper border-2 border-paper shadow-[0_3px_10px_rgba(5,30,119,0.28)] font-ui text-[11px] sm:text-xs font-bold flex items-center justify-center hover:scale-110 hover:bg-flag-blue transition-transform duration-150 cursor-pointer ${
                      hasSelected ? "ring-2 ring-brand-gold ring-offset-1 ring-offset-[#F7F9FC]" : ""
                    }`}
                  >
                    {cluster.items.length}
                  </button>
                );
              }

              const branch = cluster.items[0];
              const isSelected = activeBranch.id === branch.id;

              return (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => setSelectedId(branch.id)}
                  title={`${branch.city} — ${branch.statusLabel}`}
                  aria-label={`${branch.name}, ${branch.city}`}
                  aria-pressed={isSelected}
                  style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                  className={`group absolute -translate-x-1/2 -translate-y-full cursor-pointer focus-visible:outline-2 focus-visible:outline-flag-blue rounded-full ${
                    isSelected ? "z-30" : "z-10 hover:z-20"
                  }`}
                >
                  <TeardropPin status={branch.status} selected={isSelected} />
                  {isSelected && (
                    <span
                      dir={dict.dir}
                      className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-full mt-1 bg-wordmark-blue text-paper font-ui text-[10px] font-bold px-2 py-0.5 rounded-[2px] shadow-sm whitespace-nowrap"
                    >
                      {branch.city}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Updated Visual Legend */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-ui text-xs text-brand-grey">
            <span className="inline-flex items-center gap-1.5">
              <svg width="14" height="18" viewBox="0 0 28 36" aria-hidden="true">
                <path
                  d="M14 2C7.37 2 2 7.37 2 14c0 8.5 12 20 12 20s12-11.5 12-20c0-6.63-5.37-12-12-12z"
                  fill="#04218a"
                />
                <circle cx="14" cy="14" r="4.2" fill="#ffffff" />
              </svg>
              {content.legend.hq} / {content.legend.flagship}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <svg width="14" height="18" viewBox="0 0 28 36" aria-hidden="true">
                <path
                  d="M14 2C7.37 2 2 7.37 2 14c0 8.5 12 20 12 20s12-11.5 12-20c0-6.63-5.37-12-12-12z"
                  fill="#051e77"
                />
                <circle cx="14" cy="14" r="4.2" fill="#ffffff" />
              </svg>
              {content.legend.office}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <svg width="14" height="18" viewBox="0 0 28 36" aria-hidden="true">
                <path
                  d="M14 2C7.37 2 2 7.37 2 14c0 8.5 12 20 12 20s12-11.5 12-20c0-6.63-5.37-12-12-12z"
                  fill="#ffffff"
                  stroke="#364da1"
                  strokeWidth="3"
                />
                <circle cx="14" cy="14" r="4.2" fill="#364da1" />
              </svg>
              {content.legend.planned}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-wordmark-blue text-paper font-ui text-[10px] font-bold inline-flex items-center justify-center border border-paper shadow-xs">
                #
              </span>
              {isAr ? "تجمع إقليمي (اضغط للتكبير)" : "Cluster (click to zoom)"}
            </span>
          </div>
        </div>

        {/* Live Selected Branch Preview Card */}
        <aside
          dir={dict.dir}
          className="group lg:col-span-4 bg-paper border-2 border-flag-blue overflow-hidden flex flex-col"
        >
          <div key={activeBranch.id} className="eucca-fade-in">
            <div className="aspect-video w-full overflow-hidden bg-grey-10 border-b border-grey-30">
              <img
                src={assetPath(activeBranch.image)}
                alt={`${activeBranch.name} — ${activeBranch.city}`}
                className={`w-full h-full object-cover ${getImagePositionClass(activeBranch.image)} eucca-img-zoom`}
              />
            </div>
            <div className="p-6 space-y-5">
              <div className="space-y-3">
                <div className="w-10 h-[3px] bg-brand-gold eucca-gold-bar" />
                <div className="flex items-center justify-between gap-2">
                  <Badge
                    variant={
                      activeBranch.status === "hq" || activeBranch.status === "flagship"
                        ? "cefr"
                        : activeBranch.status === "office"
                        ? "active"
                        : "planned"
                    }
                  >
                    {activeBranch.statusLabel}
                  </Badge>
                  <span className="font-ui text-xs text-flag-blue font-bold" dir="ltr">
                    {activeBranch.slugUrl}
                  </span>
                </div>

                <div className="space-y-1">
                  <h2 className="font-display text-2xl font-bold text-wordmark-blue leading-snug">
                    {activeBranch.name}
                  </h2>
                  <p className="font-ui text-xs text-brand-grey inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-flag-blue shrink-0" />
                    <span>
                      {activeBranch.city}, {activeBranch.country}
                    </span>
                  </p>
                </div>

                <p className="font-body text-sm text-ink leading-relaxed">{activeBranch.summary}</p>
              </div>

              <div className="pt-3 border-t border-grey-20 flex items-center justify-between gap-2 font-ui text-xs">
                <span className="text-brand-grey inline-flex items-center gap-1.5">
                  <Globe2 className="w-3.5 h-3.5 text-flag-blue" />
                  {isAr ? "اللغات:" : "Languages:"}
                </span>
                <span className="font-bold text-wordmark-blue" dir="ltr">
                  {activeBranch.languages}
                </span>
              </div>

              {activeBranch.href ? (
                <Button variant="primary" href={activeBranch.href} className="w-full">
                  <span>{isAr ? "زيارة صفحة فرع القاهرة" : "Visit Cairo Branch"}</span>
                  <ArrowIcon className="w-4 h-4 eucca-link-arrow" />
                </Button>
              ) : (
                <Button variant="secondary" href={`/${dict.locale}/contact/`} className="w-full">
                  <span>{isAr ? "تواصل مع الأمانة العامة" : "Contact Secretariat"}</span>
                  <ArrowIcon className="w-4 h-4 eucca-link-arrow" />
                </Button>
              )}
            </div>
          </div>
        </aside>
      </div>

      {/* Directory Table */}
      <div className="overflow-x-auto bg-paper border border-grey-30">
        <table className="w-full border-collapse text-start">
          <thead>
            <tr className="bg-wordmark-blue text-paper">
              <th className="font-label px-4 py-3 text-start font-bold">
                {isAr ? "المركز / المكتب" : "Centre / Office"}
              </th>
              <th className="font-label px-4 py-3 text-start font-bold">
                {isAr ? "المدينة والدولة" : "City & Country"}
              </th>
              <th className="font-label px-4 py-3 text-start font-bold">
                {isAr ? "اللغات" : "Languages"}
              </th>
              <th className="font-label px-4 py-3 text-start font-bold">
                {isAr ? "الحالة" : "Status"}
              </th>
              <th className="font-label px-4 py-3 text-start font-bold">
                {isAr ? "الموقع" : "Portal"}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-grey-30 font-ui text-sm">
            {filteredBranches.map((b) => {
              const isSelected = activeBranch.id === b.id;
              return (
                <tr
                  key={b.id}
                  onClick={() => handleRowSelect(b)}
                  className={`cursor-pointer transition-colors ${
                    isSelected ? "bg-flag-blue-20/30" : "hover:bg-grey-10/60"
                  }`}
                >
                  <td className="px-4 py-3 font-bold text-wordmark-blue whitespace-nowrap">
                    {b.name}
                  </td>
                  <td className="px-4 py-3 text-ink whitespace-nowrap">
                    {b.city}, {b.country}
                  </td>
                  <td className="px-4 py-3 text-brand-grey whitespace-nowrap" dir="ltr">
                    {b.languages}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <Badge
                      variant={
                        b.status === "hq" || b.status === "flagship"
                          ? "cefr"
                          : b.status === "office"
                          ? "active"
                          : "planned"
                      }
                    >
                      {b.statusLabel}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap" dir="ltr">
                    {b.href ? (
                      <Link
                        href={b.href}
                        onClick={(e) => e.stopPropagation()}
                        className="font-bold text-flag-blue hover:underline"
                      >
                        {b.slugUrl}
                      </Link>
                    ) : (
                      <span className="text-brand-grey">{b.slugUrl}</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
