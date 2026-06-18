import Link from "next/link";

const features = [
  {
    href: "/characters",
    icon: "👤",
    title: "Character Builder",
    description:
      "Create and manage detailed characters with rich backstories, personality traits, and roles.",
  },
  {
    href: "/plot-generator",
    icon: "📖",
    title: "Story Plot Generator",
    description:
      "Generate compelling story plots powered by AI based on your genre, themes, and characters.",
  },
  {
    href: "/co-writer",
    icon: "✍️",
    title: "AI Co-Writer",
    description:
      "Write your story interactively with an AI assistant that helps develop scenes and dialogue.",
  },
  {
    href: "/visualization",
    icon: "🗺️",
    title: "Story Map",
    description:
      "Visualize character relationships and story structure with interactive maps.",
  },
];

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h1 className="text-5xl sm:text-6xl font-bold mb-6">
          <span className="text-accent-light">Story</span>Forge
        </h1>
        <p className="text-xl text-muted max-w-2xl mx-auto">
          Your AI-powered creative writing studio. Build characters, generate
          plots, co-write stories, and visualize your narrative world.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {features.map((feature) => (
          <Link
            key={feature.href}
            href={feature.href}
            className="group bg-card-bg border border-card-border rounded-2xl p-8 hover:border-accent/50 transition-all hover:shadow-lg hover:shadow-accent/5"
          >
            <span className="text-4xl mb-4 block">{feature.icon}</span>
            <h2 className="text-xl font-semibold mb-2 group-hover:text-accent-light transition-colors">
              {feature.title}
            </h2>
            <p className="text-muted text-sm leading-relaxed">
              {feature.description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
