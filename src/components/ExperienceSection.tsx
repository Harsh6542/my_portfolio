import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    year: "2024 - Present",
    role: "Full Stack Developer",
    company: "Expresso-Web Team",
    description: "Worked on club's Website updation ",
  },
  {
    year: "2025- present",
    role: "Full Stack Developer",
    company: "Hackslash",
    description: "Fixed  Bugs in official Website of the Club Hackslash.",
  },
  
];

export const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24">
      <div className="container px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-4">
            Career Path
          </h2>
          <p className="text-4xl md:text-5xl font-bold">Work Experience</p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative flex items-start gap-8 mb-12 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background -translate-x-1/2 z-10" />

              {/* Content Card */}
              <div
                className={`ml-20 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}
              >
                <div className="glass p-6 rounded-2xl card-hover">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Briefcase className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-sm font-medium text-primary">
                      {exp.year}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold mb-1">{exp.role}</h3>
                  <p className="text-muted-foreground text-sm mb-3">
                    {exp.company}
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
