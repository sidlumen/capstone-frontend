import { NextRequest, NextResponse } from "next/server";
import { getAllCharacters } from "@/lib/store";

const RELATIONSHIP_TYPES = ["ally", "enemy", "family", "romantic", "neutral"] as const;
const RELATIONSHIP_LABELS: Record<string, string[]> = {
  ally: ["trusts", "supports", "mentors", "fights alongside", "protects"],
  enemy: ["opposes", "betrayed", "rivals", "hunts", "schemes against"],
  family: ["sibling of", "parent of", "child of", "cousin of", "related to"],
  romantic: ["loves", "admires", "courting", "devoted to", "pining for"],
  neutral: ["knows", "observes", "tolerates", "avoids", "indifferent to"],
};

const ROLE_COLORS: Record<string, string> = {
  protagonist: "#22c55e",
  antagonist: "#ef4444",
  supporting: "#3b82f6",
  mentor: "#f59e0b",
  sidekick: "#a855f7",
};

export async function POST(request: NextRequest) {
  const body = await request.json();
  const charIds: string[] = body.characterIds || [];

  const allChars = getAllCharacters();
  const selected = charIds.length > 0
    ? allChars.filter((c) => charIds.includes(c.id))
    : allChars;

  if (selected.length < 2) {
    return NextResponse.json(
      { error: "At least 2 characters are needed to generate relationships" },
      { status: 400 }
    );
  }

  const nodes = selected.map((c) => ({
    id: c.id,
    name: c.name,
    role: c.role,
    color: ROLE_COLORS[c.role] || "#6b7280",
  }));

  const edges: { from: string; to: string; label: string; type: string }[] = [];
  for (let i = 0; i < selected.length; i++) {
    for (let j = i + 1; j < selected.length; j++) {
      const type = RELATIONSHIP_TYPES[Math.floor(Math.random() * RELATIONSHIP_TYPES.length)];
      const labels = RELATIONSHIP_LABELS[type];
      const label = labels[Math.floor(Math.random() * labels.length)];
      edges.push({
        from: selected[i].id,
        to: selected[j].id,
        label,
        type,
      });
    }
  }

  // Simulate AI analysis delay
  await new Promise((resolve) => setTimeout(resolve, 1200));

  const summary = `Analysis of ${selected.length} characters reveals a ${edges.length}-connection network. ` +
    `Key dynamics include ${edges.slice(0, 3).map((e) => {
      const fromName = selected.find((c) => c.id === e.from)?.name;
      const toName = selected.find((c) => c.id === e.to)?.name;
      return `${fromName} ${e.label} ${toName}`;
    }).join(", ")}. ` +
    `This creates rich narrative tension and opportunities for character development.`;

  return NextResponse.json({ nodes, edges, summary });
}
