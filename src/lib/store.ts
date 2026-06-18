import type { Character } from "@/types";

const characters: Character[] = [
  {
    id: "1",
    name: "Elena Thornwood",
    role: "protagonist",
    age: 28,
    description: "A determined archaeologist searching for a lost civilization.",
    backstory:
      "Grew up in a small village near ancient ruins, inspired by her grandmother's tales of hidden treasures.",
    traits: ["brave", "curious", "stubborn"],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Marcus Shade",
    role: "antagonist",
    age: 45,
    description: "A powerful sorcerer seeking to control ancient artifacts.",
    backstory:
      "Once a respected scholar who turned to dark magic after losing his family in a magical catastrophe.",
    traits: ["intelligent", "ruthless", "charismatic"],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export function getAllCharacters(): Character[] {
  return [...characters];
}

export function getCharacterById(id: string): Character | undefined {
  return characters.find((c) => c.id === id);
}

export function addCharacter(char: Character): Character {
  characters.push(char);
  return char;
}

export function updateCharacter(
  id: string,
  data: Partial<Character>
): Character | null {
  const index = characters.findIndex((c) => c.id === id);
  if (index === -1) return null;
  characters[index] = {
    ...characters[index],
    ...data,
    id,
    updatedAt: new Date().toISOString(),
  };
  return characters[index];
}

export function deleteCharacter(id: string): boolean {
  const index = characters.findIndex((c) => c.id === id);
  if (index === -1) return false;
  characters.splice(index, 1);
  return true;
}
