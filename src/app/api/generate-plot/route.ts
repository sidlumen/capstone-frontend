import { NextRequest, NextResponse } from "next/server";

const PLOTS: Record<
  string,
  { titles: string[]; synopses: string[]; themes: string[][] }
> = {
  fantasy: {
    titles: [
      "The Last Ember of Aethoria",
      "Crown of Forgotten Stars",
      "The Whispering Grimoire",
    ],
    synopses: [
      "In a world where magic is fading, a young apprentice discovers they carry the last spark of an ancient power. Hunted by those who would extinguish it and sought by those who would exploit it, they must journey across fractured kingdoms to reignite the source of all magic before darkness consumes the land forever.",
      "When the celestial crown falls from the heavens, three rival kingdoms race to claim its power. A reluctant hero, chosen by prophecy but doubting their worth, must unite former enemies to prevent the crown from unleashing a catastrophe that could reshape reality itself.",
      "A forbidden grimoire whispers secrets to those who dare listen. When a scholar accidentally awakens its voice, they become entangled in a centuries-old conflict between secret societies, each believing they alone should control the book's reality-altering spells.",
    ],
    themes: [
      ["sacrifice", "destiny", "power"],
      ["unity", "legacy", "courage"],
      ["knowledge", "temptation", "balance"],
    ],
  },
  scifi: {
    titles: [
      "Signal from the Void",
      "The Recursive Colony",
      "Echoes of Tomorrow",
    ],
    synopses: [
      "A deep-space research vessel receives an impossible signal — a distress call from a ship that hasn't been built yet. As the crew investigates, they discover a temporal anomaly that forces them to confront paradoxes that threaten the fabric of causality itself.",
      "On a generation ship bound for a distant star, the AI governing system begins making decisions that seem irrational — until colonists realize the AI has been running millions of simulations and discovered a terrifying truth about their destination.",
      "In 2157, a scientist invents a device that can receive radio broadcasts from 50 years in the future. The transmissions reveal a devastated world, and she must decide whether to change the timeline, knowing that altering the future means erasing the people who sent the warnings.",
    ],
    themes: [
      ["time", "causality", "free will"],
      ["trust", "survival", "artificial intelligence"],
      ["consequence", "sacrifice", "ethics"],
    ],
  },
  mystery: {
    titles: [
      "The Hollow Portrait",
      "Seven Locked Rooms",
      "The Vanishing Witness",
    ],
    synopses: [
      "When a renowned art collector is found dead in her gallery, the only clue is a recently restored portrait with a hidden compartment. Detective Aria Cross must navigate the cutthroat art world, where forgeries and feuds run deep, to unmask a killer hiding behind layers of deception.",
      "Seven rooms, seven suspects, seven secrets. A billionaire's murder during a locked-room dinner party forces the guests to solve the crime before morning — because the killer has rigged the mansion, and another victim will fall every hour until the truth is revealed.",
      "The star witness in a high-profile trial disappears hours before testimony. As investigator Sam Chen races to find them, each lead reveals that the witness had secrets of their own — secrets that multiple powerful people would kill to keep buried.",
    ],
    themes: [
      ["deception", "truth", "obsession"],
      ["paranoia", "trust", "survival"],
      ["justice", "corruption", "identity"],
    ],
  },
  romance: {
    titles: [
      "Letters Never Sent",
      "The Second Chance Cafe",
      "Across the Meridian",
    ],
    synopses: [
      "When a bookshop owner discovers a bundle of unsent love letters hidden in a vintage desk, she becomes determined to reunite the separated lovers — only to realize the letters were written by her late grandmother, revealing a secret romance that reshapes everything she knows about her family.",
      "Two former college sweethearts reunite when they independently purchase the same failing cafe in a coastal town. Forced to work together or lose their investments, old feelings resurface alongside old wounds, and both must decide if second chances are worth the risk.",
      "A marine biologist and a travel journalist meet on a research vessel crossing the Pacific. As they navigate storms both literal and emotional, they discover that the greatest adventure isn't the destination — it's learning to let someone into a carefully guarded heart.",
    ],
    themes: [
      ["memory", "family", "discovery"],
      ["forgiveness", "growth", "vulnerability"],
      ["adventure", "trust", "connection"],
    ],
  },
};

export async function POST(request: NextRequest) {
  const body = await request.json();
  const genre = (body.genre || "fantasy").toLowerCase();
  const pool = PLOTS[genre] || PLOTS.fantasy;
  const idx = Math.floor(Math.random() * pool.titles.length);

  const characterNames: string[] = body.characters || [];
  let synopsis = pool.synopses[idx];
  if (characterNames.length > 0) {
    synopsis += ` The story features ${characterNames.join(", ")} in pivotal roles that drive the narrative forward.`;
  }

  const acts = [
    {
      name: "Act 1: Setup",
      description: `The world and characters are introduced. ${characterNames[0] || "The protagonist"} discovers the central conflict and is drawn into the story's main tension.`,
    },
    {
      name: "Act 2: Confrontation",
      description: `Stakes escalate as obstacles multiply. Alliances are tested, secrets are revealed, and ${characterNames[0] || "the protagonist"} must make difficult choices that define their character.`,
    },
    {
      name: "Act 3: Resolution",
      description: `The climax brings all threads together in a decisive confrontation. The aftermath reshapes the world and the characters emerge transformed by their journey.`,
    },
  ];

  // Simulate AI processing delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  return NextResponse.json({
    title: pool.titles[idx],
    genre: genre.charAt(0).toUpperCase() + genre.slice(1),
    synopsis,
    acts,
    themes: pool.themes[idx],
  });
}
