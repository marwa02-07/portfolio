
import { Code2, Lightbulb, Rocket, Users } from "lucide-react";
const STATS = [
  { label: "années d'études", value: "3+" },
  { label: "projets académiques et personnels", value: "11+" },
  { label: "Technologies & Outils", value: "28+" },
  { label: "Performance des Projets", value: "98%" }
];
const highlights = [
  {
    icon: Code2,
    title: "Code Propre",
    description:
      "Écrire un code maintenable et évolutif, conçu pour durer et faciliter l'évolution des projets.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description:
      "Optimiser la rapidité d'exécution pour offrir une expérience utilisateur fluide et instantanée.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Travailler en synergie avec les équipes pour transformer des idées ambitieuses en solutions concrètes.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Rester à la pointe des nouvelles technologies et adopter les meilleures pratiques du secteur.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden scroll-mt-20">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="reveal reveal-delay-100">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                À propos de moi
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight reveal reveal-delay-200 text-secondary-foreground">
              Future ingénieure logicielle,
              <span className="font-serif italic font-normal text-white">
                {" "}
                un projet à la fois.
              </span>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full">
  {STATS.map((stat, idx) => (
    <div
      key={stat.label}
      className="text-left md:border-r md:border-white/30 md:pr-6 last:md:border-none reveal"
      style={{ transitionDelay: `${150 + idx * 60}ms` }}
    >
      <div className="text-2xl font-bold text-white">
        {stat.value}
      </div>
      <p className="text-sm text-white/60 mt-1">
        {stat.label}
      </p>
    </div>
  ))}
</div>
                               

            
            <div className="glass rounded-2xl p-6 glow-border reveal reveal-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "Ma mission est de créer des expériences numériques qui ne sont pas seulement fonctionnelles,
                 mais véritablement captivantes — des produits que les 
                utilisateurs adorent utiliser et que les développeurs ont plaisir à maintenir."
              </p>
            </div>
          </div>
      
                                      

          {/* Right Column - Hilights */}
          <div className="grid mt-16 sm:grid-cols-2 gap-6">
  {highlights.map((item, idx) => {
    const Icon = item.icon;

    return (
      <div
        key={item.title}
        className="glass p-6 rounded-2xl reveal hover:scale-[1.02] transition-transform duration-300"
        style={{ transitionDelay: `${200 + idx * 80}ms` }}
      >
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
          <Icon className="w-5 h-5 text-primary" />
        </div>

        <h3 className="text-lg font-semibold mb-2">
          {item.title}
        </h3>

        <p className="text-sm text-muted-foreground">
          {item.description}
        </p>
      </div>
    );
  })}
</div>
        </div>
      </div>
    </section>
  );
};
