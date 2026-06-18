import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { getAllCharacters, addCharacter } from "@/lib/store";
import type { Character } from "@/types";

export async function GET() {
  return NextResponse.json(getAllCharacters());
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const now = new Date().toISOString();
  const newCharacter: Character = {
    id: uuidv4(),
    name: body.name,
    role: body.role || "supporting",
    age: body.age || 25,
    description: body.description || "",
    backstory: body.backstory || "",
    traits: body.traits || [],
    createdAt: now,
    updatedAt: now,
  };
  addCharacter(newCharacter);
  return NextResponse.json(newCharacter, { status: 201 });
}
