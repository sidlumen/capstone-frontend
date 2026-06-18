import { NextRequest, NextResponse } from "next/server";

const RESPONSES: Record<string, string[]> = {
  scene: [
    "The moonlight filtered through the cracked cathedral windows, casting fractured silver across the stone floor. She pressed her back against the pillar, listening. Footsteps — deliberate, unhurried — echoed from the nave. Whoever followed her wasn't afraid of being heard. That terrified her more than silence would have.",
    "Dawn broke over the harbor in shades of copper and ash. The fishing boats had already departed, leaving only the old schooner creaking at its moorings. He stood at the end of the pier, the letter crumpled in his fist, watching the horizon as if it might offer an answer the words on the page could not.",
    "The marketplace erupted in chaos the moment the first shot rang out. Stalls toppled, fruit scattered across cobblestones, and a hundred voices merged into a single scream. In the eye of the storm, two strangers locked eyes — and in that instant, an unspoken pact was formed.",
  ],
  dialogue: [
    '"You know what your problem is?" she said, not looking up from the map spread across the table. "You think loyalty is the same as obedience."\n\nHe paused in the doorway. "And you think disobedience is the same as courage."\n\nA silence stretched between them — not empty, but heavy with everything neither dared to say.',
    '"I didn\'t come here to apologize," he said.\n\n"Then why did you come?"\n\nHe looked at the rain streaming down the window. "Because I realized that being right doesn\'t keep you warm at night."\n\nShe almost smiled. Almost.',
    '"Tell me the truth. Just once."\n\n"The truth?" She laughed, but there was no joy in it. "The truth is that I\'ve been protecting you from something you\'re not ready to face. And before you argue — the fact that you\'re asking proves my point."',
  ],
  description: [
    "The forest had a way of swallowing sound. Every footstep landed soft, muffled by decades of fallen needles. The trees grew so thick here that the sky was just a rumor — pale fragments glimpsed between branches that interlocked like the fingers of praying hands. It smelled of rain and resin and something older, something that had no name because no one who had smelled it had ever come back to give it one.",
    "The city sprawled below like a circuit board brought to life — veins of neon pulsing through concrete arteries, each intersection a synapse firing with movement and noise. From the rooftop, it looked almost beautiful. From the streets, she knew, it looked like survival.",
    "He was the kind of man rooms rearranged themselves around. Not tall, not loud, but possessing a gravity that bent conversations toward him and made strangers straighten their spines. His eyes were the gray of winter oceans, and just as difficult to read.",
  ],
  default: [
    "That's an interesting direction for the story. Let me suggest building on that tension by introducing an unexpected complication. What if the character discovers that the very thing they've been fighting against is something they unknowingly helped create? This kind of dramatic irony can deepen the emotional stakes considerably.",
    "I love where this is heading. Consider adding a sensory detail here — what does the air smell like? What sounds are in the background? These small touches ground the reader in the scene and make the emotional beats land harder.",
    "Great instinct. To heighten the pacing here, try shorter sentences. Fragment them. Let the rhythm mirror the urgency your character feels. Then, when the moment of revelation comes, slow everything down with a long, detailed sentence that forces the reader to breathe.",
  ],
};

function getResponse(message: string): string {
  const lower = message.toLowerCase();
  let category = "default";
  if (
    lower.includes("scene") ||
    lower.includes("setting") ||
    lower.includes("write a scene")
  ) {
    category = "scene";
  } else if (
    lower.includes("dialogue") ||
    lower.includes("conversation") ||
    lower.includes("talk")
  ) {
    category = "dialogue";
  } else if (
    lower.includes("describe") ||
    lower.includes("description") ||
    lower.includes("what does")
  ) {
    category = "description";
  }

  const pool = RESPONSES[category];
  return pool[Math.floor(Math.random() * pool.length)];
}

export async function POST(request: NextRequest) {
  const { message } = await request.json();
  if (!message || typeof message !== "string") {
    return NextResponse.json(
      { error: "Message is required" },
      { status: 400 }
    );
  }

  // Simulate AI thinking time
  await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1500));

  return NextResponse.json({
    reply: getResponse(message),
  });
}
