"use client";

import { useState, useEffect } from "react";
import type { Character, RelationshipNode, RelationshipEdge } from "@/types";
import RelationshipMap from "@/components/RelationshipMap";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessage";

const EDGE_TYPE_STYLES: Record<string, { color: string; label: string }> = {
  ally: { color: "bg-green-500", label: "Ally" },
  enemy: { color: "bg-red-500", label: "Enemy" },
  family: { color: "bg-yellow-500", label: "Family" },
  romantic: { color: "bg-pink-500", label: "Romantic" },
  neutral: { color: "bg-gray-500", label: "Neutral" },
};

export default function VisualizationPage() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [nodes, setNodes] = useState<RelationshipNode[]>([]);
  const [edges, setEdges] = useState<RelationshipEdge[]>([]);
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingChars, setLoadingChars] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/characters")
      .then((res) => res.json())
      .then((data) => {
        setCharacters(data);
        setSelectedIds(data.map((c: Character) => c.id));
      })
      .catch(() => setError("Failed to load characters"))
      .finally(() => setLoadingChars(false));
  }, []);

  function toggleCharacter(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  }

  async function analyze() {
    if (selectedIds.length < 2) {
      setError("Select at least 2 characters");
      return;
    }
    setLoading(true);
    setError("");
    setNodes([]);
    setEdges([]);
    setSummary("");

    try {
      const res = await fetch("/api/analyze-relationships", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ characterIds: selectedIds }),
      });
      if (!res.ok) throw new Error("Failed to analyze relationships");
      const data = await res.json();
      setNodes(data.nodes);
      setEdges(data.edges);
      setSummary(data.summary);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Analysis failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Story Visualization</h1>
        <p className="text-muted text-sm mt-1">
          Visualize character relationships and story dynamics
        </p>
      </div>

      <div className="bg-card-bg border border-card-border rounded-2xl p-6 mb-8">
        {loadingChars ? (
          <LoadingSpinner message="Loading characters..." />
        ) : characters.length < 2 ? (
          <div className="text-center py-8 text-muted">
            <p className="text-lg font-medium">Not enough characters</p>
            <p className="text-sm mt-1">
              Create at least 2 characters in the Character Builder first
            </p>
          </div>
        ) : (
          <>
            <label className="block text-sm font-medium mb-3">
              Select Characters to Analyze
            </label>
            <div className="flex flex-wrap gap-2 mb-5">
              {characters.map((char) => (
                <button
                  key={char.id}
                  onClick={() => toggleCharacter(char.id)}
                  className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                    selectedIds.includes(char.id)
                      ? "bg-accent/30 text-accent-light border border-accent/50"
                      : "bg-card-border/50 text-muted hover:text-foreground border border-transparent"
                  }`}
                >
                  {char.name}
                </button>
              ))}
            </div>
            <button
              onClick={analyze}
              disabled={loading || selectedIds.length < 2}
              className="px-6 py-2.5 bg-accent hover:bg-accent-hover text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
            >
              {loading ? "Analyzing..." : "Analyze Relationships"}
            </button>
          </>
        )}
      </div>

      {error && (
        <div className="mb-6">
          <ErrorMessage message={error} onRetry={analyze} />
        </div>
      )}

      {loading && (
        <LoadingSpinner message="AI is analyzing character relationships..." />
      )}

      {nodes.length > 0 && !loading && (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-card-bg border border-card-border rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Relationship Map</h2>
              <div className="flex flex-wrap gap-3">
                {Object.entries(EDGE_TYPE_STYLES).map(([type, style]) => (
                  <div key={type} className="flex items-center gap-1.5">
                    <div className={`w-3 h-3 rounded-full ${style.color}`} />
                    <span className="text-xs text-muted">{style.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <RelationshipMap nodes={nodes} edges={edges} />
          </div>

          {summary && (
            <div className="bg-card-bg border border-card-border rounded-2xl p-6">
              <h2 className="text-lg font-semibold mb-3">AI Analysis</h2>
              <p className="text-sm text-muted leading-relaxed">{summary}</p>
            </div>
          )}

          <div className="bg-card-bg border border-card-border rounded-2xl p-6">
            <h2 className="text-lg font-semibold mb-4">Relationships</h2>
            <div className="space-y-3">
              {edges.map((edge, i) => {
                const fromNode = nodes.find((n) => n.id === edge.from);
                const toNode = nodes.find((n) => n.id === edge.to);
                const style = EDGE_TYPE_STYLES[edge.type];
                return (
                  <div
                    key={i}
                    className="flex items-center gap-3 bg-background/50 rounded-xl p-3 border border-card-border/50"
                  >
                    <div className={`w-2 h-2 rounded-full ${style.color} shrink-0`} />
                    <span className="text-sm font-medium">{fromNode?.name}</span>
                    <span className="text-xs text-muted italic">{edge.label}</span>
                    <span className="text-sm font-medium">{toNode?.name}</span>
                    <span className="ml-auto text-xs text-muted px-2 py-0.5 bg-card-border/50 rounded">
                      {style.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
