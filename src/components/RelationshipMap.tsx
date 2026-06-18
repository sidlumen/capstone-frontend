"use client";

import { useRef, useEffect, useCallback } from "react";
import type { RelationshipNode, RelationshipEdge } from "@/types";

const EDGE_COLORS: Record<string, string> = {
  ally: "#22c55e",
  enemy: "#ef4444",
  family: "#f59e0b",
  romantic: "#ec4899",
  neutral: "#6b7280",
};

interface Props {
  nodes: RelationshipNode[];
  edges: RelationshipEdge[];
}

export default function RelationshipMap({ nodes, edges }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const w = rect.width;
    const h = rect.height;
    ctx.clearRect(0, 0, w, h);

    const centerX = w / 2;
    const centerY = h / 2;
    const radius = Math.min(w, h) * 0.35;

    const positions = nodes.map((_, i) => {
      const angle = (2 * Math.PI * i) / nodes.length - Math.PI / 2;
      return {
        x: centerX + radius * Math.cos(angle),
        y: centerY + radius * Math.sin(angle),
      };
    });

    edges.forEach((edge) => {
      const fromIdx = nodes.findIndex((n) => n.id === edge.from);
      const toIdx = nodes.findIndex((n) => n.id === edge.to);
      if (fromIdx === -1 || toIdx === -1) return;

      const from = positions[fromIdx];
      const to = positions[toIdx];

      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.strokeStyle = EDGE_COLORS[edge.type] || "#6b7280";
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.6;
      ctx.stroke();
      ctx.globalAlpha = 1;

      const midX = (from.x + to.x) / 2;
      const midY = (from.y + to.y) / 2;
      ctx.font = "11px Arial";
      ctx.fillStyle = EDGE_COLORS[edge.type] || "#6b7280";
      ctx.textAlign = "center";
      ctx.fillText(edge.label, midX, midY - 6);
    });

    nodes.forEach((node, i) => {
      const pos = positions[i];

      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 28, 0, Math.PI * 2);
      ctx.fillStyle = node.color;
      ctx.globalAlpha = 0.2;
      ctx.fill();
      ctx.globalAlpha = 1;

      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 28, 0, Math.PI * 2);
      ctx.strokeStyle = node.color;
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.font = "bold 13px Arial";
      ctx.fillStyle = "#1a1a2e";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const name = node.name.length > 10
        ? node.name.slice(0, 9) + "..."
        : node.name;
      ctx.fillText(name, pos.x, pos.y);

      ctx.font = "10px Arial";
      ctx.fillStyle = node.color;
      ctx.fillText(node.role, pos.x, pos.y + 40);
    });
  }, [nodes, edges]);

  useEffect(() => {
    draw();
    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, [draw]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full bg-background/50 rounded-xl border border-card-border"
      style={{ height: "420px" }}
    />
  );
}
