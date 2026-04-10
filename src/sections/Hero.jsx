import { Button } from "@/components/Button";
import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";

import {
  ArrowRight,
  ChevronDown,
  Download,
} from "lucide-react";

import {
  FaJava,
  FaPython,
  FaNodeJs,
  FaReact,
  FaLinux,
  FaGitAlt,
} from "react-icons/fa";

import { SiJavascript, SiMongodb, SiMysql, SiTailwindcss } from "react-icons/si";

import { DiDatabase, DiPhp } from "react-icons/di";
const skills = [
  { name: "Java", icon: FaJava },
  { name: "Python", icon: FaPython },
  { name: "C", icon: DiDatabase },
  { name: "Node.js", icon: FaNodeJs },
  { name: "JavaScript", icon: SiJavascript },
  { name: "PHP", icon: DiPhp },
  { name: "MongoDB", icon: SiMongodb },
  { name: "HTML/CSS", icon: SiJavascript },
  { name: "React.js", icon: FaReact },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Linux", icon: FaLinux },
  { name: "SQL", icon: SiMysql },
  { name: "Git", icon: FaGitAlt },
];

const dots = [...Array(30)].map(() => ({
  left: Math.random() * 100,
  top: Math.random() * 100,
  duration: 15 + Math.random() * 20,
  delay: Math.random() * 5,
}));

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Bg */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg1.jpg"
          alt="Hero image"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background" />
      </div>

      {/* Green Dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {dots.map((dot, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full opacity-60"
            style={{
              backgroundColor: "	#aad6ec",
              left: `${dot.left}%`,
              top: `${dot.top}%`,
              animation: `slow-drift ${dot.duration}s ease-in-out infinite`,
              animationDelay: `${dot.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            <div className="reveal reveal-delay-100">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
                <span className="w-2 h-2 bg-primary mx-autorounded-full animate-pulse" />
                Future ingénieure logicielle
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight reveal reveal-delay-200">
                BENZIANE MARWA
               <br />
                <span className="font-serif text-2xl italic font-normal text-white">
                  INGÉNIERIE LOGICIELLE
                </span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg reveal reveal-delay-300">
                Future ingénieure logicielle, je conçois des systèmes performants et scalables. 
                De l'idée à la mise en production, j'utilise les technologies de pointe pour bâtir des applications qui répondent aux enjeux de demain.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 reveal reveal-delay-400">
              <a href="#contact">
                <Button size="lg">
                  Me contacter <ArrowRight className="w-5 h-5" />
                </Button>
              </a>
              <a
  href="/cv.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-medium transition-all duration-300 group border border-primary/30 bg-primary/10 hover:bg-primary hover:text-primary-foreground text-primary"
>
  <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform duration-300" />
  Télécharger mon CV
</a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 reveal reveal-delay-500">
              <span className="text-sm text-muted-foreground">Follow me: </span>
              {[
                { icon: FaGithub, href: "https://github.com/marwa02-07" },
                { icon: FaLinkedin, href: "https://www.linkedin.com/in/marwa-benziane-b7020b384" },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
                >
                  {<social.icon className="w-5 h-5" />}
                </a>
              ))}
            </div>
          </div>
          {/* Right Column - Profile Image */}
          <div className="relatice reveal reveal-delay-400">
            {/* Profile Image */}
            <div className="relative max-w-md mx-auto">
              <div
                className="absolute inset-0 
              rounded-3xl bg-gradient-to-br 
              from-primary/30 via-transparent 
              to-primary/10 blur-2xl animate-pulse"
              />
              <div className="relative glass rounded-3xl p-2 glow-border">
                <img
                  src="public/ME.png"
                  alt="Benziane Marwa"
                  className="w-full aspect-[4/5] object-cover rounded-2xl"
                />

                {/* Floating Badge */}
                <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm font-medium">
                      Available for work
                    </span>
                  </div>
                </div>
                
              </div>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mt-7 animate-fade-in animation-delay-600 ">
          <p className="text-sm text-muted-foreground mb-6 text-center">
            Mon Stack Technique
          </p>
          <div className="relative overflow-hidden">
            <div
              className="absolute left-0 top-0 bottom-0 w-32
             bg-gradient-to-r from-background to-transparent z-10"
            />
            <div
              className="absolute right-0 top-0 bottom-0 w-32
             bg-gradient-to-l from-background to-transparent z-10"
            />
            <div className="flex animate-marquee">
              {[...skills, ...skills].map((skill, idx) => {
  const Icon = skill.icon;

  return (
    <div
      key={idx}
      className="flex-shrink-0 px-8 py-4 flex flex-col items-center gap-2"
    >
      <Icon size={50} className="text-muted-foreground/60" />

      <span className="text-xl font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors text-center">
        {skill.name}
      </span>
    </div>
  );
})}
            </div>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 
      reveal reveal-delay-800"
      >
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
        >
          <span className="text-xs uppercase tracking-wider">Défiler pour découvrir</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </a>
      </div>
    </section>
  );
};