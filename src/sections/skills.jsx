import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import * as Icons from "lucide-react";
import { skills } from "./skill";

const categoryMeta = [
  { key: "Languages", title: "Langages de programmation" },
  { key: "Frontend", title: "Développement Frontend" },
  { key: "Backend", title: "Développement Backend" },
  { key: "Database", title: "Bases de données" },
  { key: "Desktop", title: "Développement Desktop" },
  { key: "DevOps", title: "DevOps & Systèmes" },
  { key: "Tools", title: "Outils & Plateformes" },
  { key: "Systems", title: "Systèmes & Réseaux" },
  { key: "Modeling", title: "Modélisation & Design" },
  { key: "Specialized", title: "Technologies spécialisées" },
  { key: "Other", title: "Autres technologies" },
];

const proficiencyLevels = {
  Expert: 96,
  Advanced: 80,
  Intermediate: 60,
  Beginner: 40,
};

const levelClasses = {
  Expert: "text-primary bg-primary/10 border border-primary/20",
  Advanced: "text-secondary  bg-secondary/10 border border-secondary/20",
  Intermediate: "text-white/80 bg-white/10 border border-white/20",
  Beginner: "text-muted-foreground bg-muted/20 border border-muted/30",
};

export const Skills = () => {
  const categories = categoryMeta
    .map((category) => ({
      ...category,
      items: skills.filter((skill) => skill.category === category.key),
    }))
    .filter((category) => category.items.length > 0);

  const [activeIndex, setActiveIndex] = useState(0);
  const activeCategory = categories[activeIndex] || categories[0] || {
    title: "",
    items: [],
  };

  const next = () => {
    if (!categories.length) return;
    setActiveIndex((prev) => (prev + 1) % categories.length);
  };

  const previous = () => {
    if (!categories.length) return;
    setActiveIndex((prev) => (prev - 1 + categories.length) % categories.length);
  };

  return (
    <section id="skills" className="py-32 relative overflow-hidden scroll-mt-20">
      <div className="absolute top-1/2 left-1/2 w-195 h-195 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase reveal reveal-delay-100">
            Mon Expertise
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-secondary-foreground reveal reveal-delay-200">
            Compétences & Maîtrise Technique
          </h2>
          <p className="text-muted-foreground reveal reveal-delay-300">
            Organisées par domaine, avec niveaux d'expertise et un système visuel soigné.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="glass rounded-3xl p-8 glow-border">
            <div className="mb-8 border-b border-white/10 pb-4">
              <p className="text-sm text-primary uppercase tracking-[0.35em] font-semibold mb-2">
                {activeCategory.title}
              </p>
              <h3 className="text-2xl font-semibold text-white">
                {activeCategory.items.length} tool{activeCategory.items.length > 1 ? "s" : ""}
              </h3>
            </div>

            <div className="space-y-5">
              {activeCategory.items.map((skill) => {
                const IconComponent = Icons[skill.icon] || Icons.Code2;
                const proficiency = proficiencyLevels[skill.level] ?? 50;
                return (
                  <div
                    key={skill.id}
                    className="rounded-3xl border border-white/10 bg-white/5 p-4"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="p-3 rounded-2xl bg-white/5 text-primary">
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-white font-semibold">{skill.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {skill.category}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          levelClasses[skill.level] || levelClasses.Intermediate
                        }`}
                      >
                        {skill.level}
                      </span>
                    </div>
                    <div className="mt-4">
                      <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                        <div
                        className="h-full bg-linear-to-r from-primary to-secondary transition-all duration-700"
                          style={{ width: `${proficiency}%` }}
                        />
                      </div>
                      <p className="mt-2 text-xs text-muted-foreground">
                        {proficiency}% proficiency
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                className="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
                onClick={previous}
              >
                <ChevronLeft />
              </button>

              <div className="flex gap-2">
                {categories.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveIndex(idx)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? "w-8 bg-primary"
                        : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
