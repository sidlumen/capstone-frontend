"use client";

import { useState } from "react";
import type { Character } from "@/types";

const ROLES: Character["role"][] = [
  "protagonist",
  "antagonist",
  "supporting",
  "mentor",
  "sidekick",
];

interface CharacterFormProps {
  initial?: Character;
  onSubmit: (data: Omit<Character, "id" | "createdAt" | "updatedAt">) => void;
  onCancel: () => void;
  loading?: boolean;
}

export default function CharacterForm({
  initial,
  onSubmit,
  onCancel,
  loading,
}: CharacterFormProps) {
  const [name, setName] = useState(initial?.name ?? "");
  const [role, setRole] = useState<Character["role"]>(
    initial?.role ?? "supporting"
  );
  const [age, setAge] = useState(initial?.age ?? 25);
  const [description, setDescription] = useState(initial?.description ?? "");
  const [backstory, setBackstory] = useState(initial?.backstory ?? "");
  const [traitInput, setTraitInput] = useState("");
  const [traits, setTraits] = useState<string[]>(initial?.traits ?? []);

  function addTrait() {
    const t = traitInput.trim().toLowerCase();
    if (t && !traits.includes(t)) {
      setTraits([...traits, t]);
      setTraitInput("");
    }
  }

  function removeTrait(trait: string) {
    setTraits(traits.filter((t) => t !== trait));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit({ name, role, age, description, backstory, traits });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 animate-fade-in">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1.5">Name *</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-background border border-card-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-accent"
            placeholder="Character name"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Role *</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as Character["role"])}
            className="w-full bg-background border border-card-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-accent"
          >
            {ROLES.map((r) => (
              <option key={r} value={r}>
                {r.charAt(0).toUpperCase() + r.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1.5">Age</label>
        <input
          type="number"
          min={1}
          max={999}
          value={age}
          onChange={(e) => setAge(Number(e.target.value))}
          className="w-32 bg-background border border-card-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-accent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1.5">
          Description *
        </label>
        <textarea
          required
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full bg-background border border-card-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-accent resize-none"
          placeholder="A brief description of this character"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1.5">Backstory</label>
        <textarea
          rows={3}
          value={backstory}
          onChange={(e) => setBackstory(e.target.value)}
          className="w-full bg-background border border-card-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-accent resize-none"
          placeholder="Character's backstory and history"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1.5">
          Personality Traits
        </label>
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            value={traitInput}
            onChange={(e) => setTraitInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addTrait();
              }
            }}
            className="flex-1 bg-background border border-card-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-accent"
            placeholder="Type a trait and press Enter"
          />
          <button
            type="button"
            onClick={addTrait}
            className="px-4 py-2.5 bg-card-border hover:bg-card-border/70 rounded-lg text-sm transition-colors"
          >
            Add
          </button>
        </div>
        {traits.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {traits.map((trait) => (
              <span
                key={trait}
                className="inline-flex items-center gap-1 px-3 py-1 bg-accent/20 text-accent-light rounded-full text-xs"
              >
                {trait}
                <button
                  type="button"
                  onClick={() => removeTrait(trait)}
                  className="hover:text-danger ml-1"
                >
                  x
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2.5 bg-accent hover:bg-accent-hover text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
        >
          {loading ? "Saving..." : initial ? "Update Character" : "Create Character"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-2.5 bg-card-border hover:bg-card-border/70 rounded-lg text-sm font-medium transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
