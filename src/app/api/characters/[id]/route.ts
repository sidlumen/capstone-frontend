import { NextRequest, NextResponse } from "next/server";
import {
  getCharacterById,
  updateCharacter,
  deleteCharacter,
} from "@/lib/store";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const character = getCharacterById(id);
  if (!character) {
    return NextResponse.json({ error: "Character not found" }, { status: 404 });
  }
  return NextResponse.json(character);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const updated = updateCharacter(id, body);
  if (!updated) {
    return NextResponse.json({ error: "Character not found" }, { status: 404 });
  }
  return NextResponse.json(updated);
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const success = deleteCharacter(id);
  if (!success) {
    return NextResponse.json({ error: "Character not found" }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}
