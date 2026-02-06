import { motion } from "framer-motion";

const technologies = [
  { name: "React", icon: "⚛️" },
  { name: "Node.js", icon: "🟢" },
  { name: "TypeScript", icon: "📘" },
  { name: "Python", icon: "🐍" },
  { name: "Express", icon: "🚀" },
  { name: "MongoDB", icon: "🍃" },
  { name: "PostgreSQL", icon: "🐘" },
  { name: "Next.js", icon: "▲" },
  { name: "Tailwind", icon: "🎨" },
  { name: "Docker", icon: "🐳" },
  { name: "AWS", icon: "☁️" },
  { name: "Git", icon: "📦" },
];

const TechBadge = ({ name, icon }: { name: string; icon: string }) => (
  <div className="flex items-center gap-3 px-6 py-3 glass rounded-full whitespace-nowrap mx-2">
    <span className="text-lg">{icon}</span>
    <span className="text-sm font-medium text-foreground">{name}</span>
  </div>
);

export const TechStack = () => {
  return (
    <section className="py-20 overflow-hidden">
      <div className="container px-4 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">
            Tech Stack
          </h2>
          <p className="text-muted-foreground">Technologies I work with</p>
        </motion.div>
      </div>

      {/* Marquee */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />
        
        <div className="flex overflow-hidden">
          <div className="flex animate-marquee">
            {technologies.map((tech, index) => (
              <TechBadge key={`first-${index}`} {...tech} />
            ))}
          </div>
          <div className="flex animate-marquee">
            {technologies.map((tech, index) => (
              <TechBadge key={`second-${index}`} {...tech} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
