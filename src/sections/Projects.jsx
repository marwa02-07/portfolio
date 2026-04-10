import { ArrowUpRight } from "lucide-react";
import {
  FaGithub,
} from "react-icons/fa";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
const projects = [
  {
    title: "Application d’Évaluation Sécurisée avec Codes d’Accès Dynamiques",
    description:
      "ExamSecure : Application desktop JavaFX et MongoDB dédiée à la création et au passage sécurisé de QCM chronométrés. Elle automatise la gestion des examens via une architecture MVC, offrant aux enseignants des analyses statistiques détaillées et aux étudiants un environnement d'évaluation contrôlé.",
    image: "public/QCMproject.png",
    tags: ["java", "Css", "javafx", "mongodb", "Maven", "git"],
    link: "#",
    FaGithub: "#",
  },
  {
    title: "Application de gestion d'un hôpital",
    description:
      "Plateforme web de gestion d'un hôpital permettant la gestion des patients, des rendez-vous et des consultations. Interface dédiée pour le médecin, la secrétaire et les patients.",
    image: "public/hpital.png",
    tags: ["HTML", "Css", "Bootstrap", "PHP", "MySQL", 'JavaScript'],
    link: "#",
    FaGithub: "#",
  }, 
  {
  title: "Portfolio Professionnel v1.0",
  category: "Front-end & Design",
  description:
    "Conception et développement d'une interface immersive haute performance. Focus sur l'expérience utilisateur (UX), l'accessibilité et l'optimisation des performances avec une architecture de composants réutilisables.",
  image: "public/portfolio.png", // Une capture de ton site actuel
  tags: ["React.js", "Tailwind CSS", "JavaScript"],
  github: "#",
  demo: "#" 
}
];

import { useState } from "react";

export const Projects = () => {
  const [showAll, setShowAll] = useState(false);

  return (
    <section id="projects" className="py-32 relative overflow-hidden scroll-mt-20">
      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto  max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase reveal reveal-delay-100">
            Projects
          </span>
          <h2 className="text-4xl md:text-5xl font-serif italic font-bold mt-4 mb-6 reveal reveal-delay-200 text-secondary-foreground">
           Projets Académiques
            
          </h2>
          <p className="text-muted-foreground reveal reveal-delay-300">
            Découvrez mes meilleures réalisations, classées par récence.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects
  .slice(0, showAll ? projects.length : 2)
  .map((project, idx) => (
    <div
      key={idx}
      className="group glass rounded-2xl overflow-hidden md:row-span-1"
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-video">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60" />

        <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <a
            href={project.link}
            className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
          >
            <ArrowUpRight className="w-5 h-5" />
          </a>

          <a
            href={project.FaGithub}
            className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
          >
            <FaGithub className="w-5 h-5" />
          </a>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4 ">
        <div className="flex items-start justify-between">
          <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
            {project.title}
          </h3>

          <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
        </div>

        <p className="text-muted-foreground text-sm">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag, tagIdx) => (
            <span
              key={tagIdx}
              className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  ))}
        </div>
        <div className="text-center mt-12">
  <button
    onClick={() => setShowAll(!showAll)}
    className="px-6 py-3 rounded-full glass border border-white/10 text-white hover:bg-primary hover:text-primary-foreground transition-all duration-300"
  >
    {showAll ? "Show Less" : "View All Projects"}
  </button>
</div>

        
      </div>
    </section>
  );
};