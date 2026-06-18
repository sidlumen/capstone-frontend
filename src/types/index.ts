export interface Character {
  id: string;
  name: string;
  role: "protagonist" | "antagonist" | "supporting" | "mentor" | "sidekick";
  age: number;
  description: string;
  backstory: string;
  traits: string[];
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PlotResult {
  title: string;
  genre: string;
  synopsis: string;
  acts: { name: string; description: string }[];
  themes: string[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface RelationshipNode {
  id: string;
  name: string;
  role: string;
  color: string;
}

export interface RelationshipEdge {
  from: string;
  to: string;
  label: string;
  type: "ally" | "enemy" | "family" | "romantic" | "neutral";
}
