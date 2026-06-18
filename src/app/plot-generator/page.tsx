"use client";

import { useState, useEffect } from "react";
import type { Character } from "@/types";
import type { PlotResult } from "@/types";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessage";

const GENRES = ["Fantasy", "Sci-Fi", "Mystery", "Romance"];

export default function PlotGeneratorPage() {
  const [genre, setGenre] = useState("Fantasy");
  const [characters, setCharacters] = useState<Character[]>([]);
  const [selectedCharIds, setSelectedCharIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingChars, setLoadingChars] = useState(true);
  const [error, setError] = useState("");
  const [result, setResult] = useState<PlotResult | null>(null);

  useEffect(() => {
    fetch("/api/characters")
      .then((res) => res.json())
      .then((data) => setCharacters(data))
      .catch(() => {})
      .finally(() => setLoadingChars(false));
  }, []);

  function toggleCharacter(id: string) {
    setSelectedCharIds((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  }

  async function generate() {
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const selectedNames = characters
        .filter((c) => selectedCharIds.includes(c.id))
        .map((c) => c.name);

      const res = await fetch("/api/generate-plot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ genre: genre.toLowerCase(), characters: selectedNames }),
      });
      if (!res.ok) throw new Error("Failed to generate plot");
      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Generation failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Story Plot Generator</h1>
        <p className="text-muted text-sm mt-1">
          AI-powered plot generation based on your genre and characters
        </p>
      </div>

      <div className="bg-card-bg border border-card-border rounded-2xl p-6 mb-8">
        <div className="mb-5">
          <label className="block text-sm font-medium mb-2">Select Genre</label>
          <div className="flex flex-wrap gap-2">
            {GENRES.map((g) => (
              <button
                key={g}
                onClick={() => setGenre(g)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  genre === g
                    ? "bg-accent text-white"
                    : "bg-card-border/50 text-muted hover:text-foreground"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {!loadingChars && characters.length > 0 && (
          <div className="mb-5">
            <label className="block text-sm font-medium mb-2">
              Include Characters (optional)
            </label>
            <div className="flex flex-wrap gap-2">
              {characters.map((char) => (
                <button
                  key={char.id}
                  onClick={() => toggleCharacter(char.id)}
                  className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                    selectedCharIds.includes(char.id)
                      ? "bg-accent/30 text-accent-light border border-accent/50"
                      : "bg-card-border/50 text-muted hover:text-foreground border border-transparent"
                  }`}
                >
                  {char.name}
                </button>
              ))}
            </div>
          </div>
        )}

        <button
          onClick={generate}
          disabled={loading}
          className="px-6 py-2.5 bg-accent hover:bg-accent-hover text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
        >
          {loading ? "Generating..." : "Generate Plot"}
        </button>
      </div>

      {error && (
        <div className="mb-6">
          <ErrorMessage message={error} onRetry={generate} />
        </div>
      )}

      {loading && <LoadingSpinner message="AI is crafting your story plot..." />}

      {result && !loading && (
        <div className="bg-card-bg border border-card-border rounded-2xl p-6 animate-fade-in">
          <div className="mb-6">
            <span className="px-3 py-1 bg-accent/20 text-accent-light rounded-full text-xs font-medium">
              {result.genre}
            </span>
            <h2 className="text-2xl font-bold mt-3">{result.title}</h2>
          </div>

          <div className="mb-6">
            <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mb-2">
              Synopsis
            </h3>
            <p className="text-sm leading-relaxed">{result.synopsis}</p>
          </div>

          <div className="mb-6">
            <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mb-3">
              Story Structure
            </h3>
            <div className="space-y-3">
              {result.acts.map((act, i) => (
                <div
                  key={i}
                  className="bg-background/50 rounded-xl p-4 border border-card-border/50"
                >
                  <h4 className="font-semibold text-sm mb-1">{act.name}</h4>
                  <p className="text-sm text-muted">{act.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mb-2">
              Themes
            </h3>
            <div className="flex flex-wrap gap-2">
              {result.themes.map((theme) => (
                <span
                  key={theme}
                  className="px-3 py-1 bg-accent/10 text-accent-light rounded-full text-xs"
                >
                  {theme}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
