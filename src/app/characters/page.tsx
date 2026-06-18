"use client";

import { useState, useEffect, useCallback } from "react";
import type { Character } from "@/types";
import CharacterForm from "@/components/CharacterForm";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessage";

const ROLE_COLORS: Record<Character["role"], string> = {
  protagonist: "bg-green-500/20 text-green-400",
  antagonist: "bg-red-500/20 text-red-400",
  supporting: "bg-blue-500/20 text-blue-400",
  mentor: "bg-yellow-500/20 text-yellow-400",
  sidekick: "bg-purple-500/20 text-purple-400",
};

export default function CharactersPage() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Character | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const fetchCharacters = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/characters");
      if (!res.ok) throw new Error("Failed to fetch characters");
      const data = await res.json();
      setCharacters(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCharacters();
  }, [fetchCharacters]);

  async function handleCreate(
    data: Omit<Character, "id" | "createdAt" | "updatedAt">
  ) {
    setSaving(true);
    try {
      const res = await fetch("/api/characters", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create character");
      const newChar = await res.json();
      setCharacters((prev) => [...prev, newChar]);
      setShowForm(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create");
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdate(
    data: Omit<Character, "id" | "createdAt" | "updatedAt">
  ) {
    if (!editing) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/characters/${editing.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to update character");
      const updated = await res.json();
      setCharacters((prev) =>
        prev.map((c) => (c.id === editing.id ? updated : c))
      );
      setEditing(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this character?")) return;
    try {
      const res = await fetch(`/api/characters/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete character");
      setCharacters((prev) => prev.filter((c) => c.id !== id));
      if (expandedId === id) setExpandedId(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete");
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Character Builder</h1>
          <p className="text-muted text-sm mt-1">
            Create and manage your story characters
          </p>
        </div>
        {!showForm && !editing && (
          <button
            onClick={() => setShowForm(true)}
            className="px-5 py-2.5 bg-accent hover:bg-accent-hover text-white rounded-lg text-sm font-medium transition-colors"
          >
            + New Character
          </button>
        )}
      </div>

      {error && (
        <div className="mb-6">
          <ErrorMessage message={error} onRetry={fetchCharacters} />
        </div>
      )}

      {(showForm || editing) && (
        <div className="bg-card-bg border border-card-border rounded-2xl p-6 mb-8">
          <h2 className="text-lg font-semibold mb-4">
            {editing ? `Edit: ${editing.name}` : "New Character"}
          </h2>
          <CharacterForm
            initial={editing ?? undefined}
            onSubmit={editing ? handleUpdate : handleCreate}
            onCancel={() => {
              setShowForm(false);
              setEditing(null);
            }}
            loading={saving}
          />
        </div>
      )}

      {loading ? (
        <LoadingSpinner message="Loading characters..." />
      ) : characters.length === 0 ? (
        <div className="text-center py-16 text-muted">
          <p className="text-4xl mb-4">👤</p>
          <p className="text-lg font-medium">No characters yet</p>
          <p className="text-sm mt-1">Create your first character to get started</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {characters.map((char) => (
            <div
              key={char.id}
              className="bg-card-bg border border-card-border rounded-2xl overflow-hidden transition-all hover:border-card-border/80"
            >
              <div
                className="p-5 cursor-pointer"
                onClick={() =>
                  setExpandedId(expandedId === char.id ? null : char.id)
                }
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-lg font-semibold">{char.name}</h3>
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium mt-1 ${ROLE_COLORS[char.role]}`}
                    >
                      {char.role}
                    </span>
                  </div>
                  <span className="text-muted text-sm">Age {char.age}</span>
                </div>
                <p className="text-sm text-muted mt-2 line-clamp-2">
                  {char.description}
                </p>
                {char.traits.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {char.traits.map((trait) => (
                      <span
                        key={trait}
                        className="px-2 py-0.5 bg-card-border/50 rounded text-xs text-muted"
                      >
                        {trait}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {expandedId === char.id && (
                <div className="border-t border-card-border p-5 animate-fade-in">
                  {char.backstory && (
                    <div className="mb-4">
                      <h4 className="text-sm font-medium mb-1">Backstory</h4>
                      <p className="text-sm text-muted">{char.backstory}</p>
                    </div>
                  )}
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setEditing(char);
                        setShowForm(false);
                        setExpandedId(null);
                      }}
                      className="px-4 py-2 bg-accent/20 hover:bg-accent/30 text-accent-light rounded-lg text-sm transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(char.id)}
                      className="px-4 py-2 bg-danger/20 hover:bg-danger/30 text-danger rounded-lg text-sm transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
