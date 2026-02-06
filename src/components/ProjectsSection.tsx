import { motion } from "framer-motion";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    id: 1,
    title: "Project Alpha",
    description: "A full-stack e-commerce platform with real-time inventory management and AI-powered recommendations.",
    tags: ["React", "Node.js", "MongoDB", "Redis"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    liveUrl: "#",
    githubUrl: "#",
    span: "col-span-1 md:col-span-2",
    height: "h-80",
  },
  {
    id: 2,
    title: "Project Beta",
    description: "Real-time collaboration tool for remote teams with video conferencing and shared workspaces.",
    tags: ["TypeScript", "WebRTC", "PostgreSQL"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    liveUrl: "#",
    githubUrl: "#",
    span: "col-span-1",
    height: "h-80",
  },
  {
    id: 3,
    title: "Project Gamma",
    description: "Mobile-first fitness tracking app with personalized workout plans.",
    tags: ["React Native", "Express", "ML"],
    image: "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?w=800&h=600&fit=crop",
    liveUrl: "#",
    githubUrl: "#",
    span: "col-span-1",
    height: "h-80",
  },
  {
    id: 4,
    title: "Project Delta",
    description: "AI-powered content management system with automated SEO optimization and analytics dashboard.",
    tags: ["Python", "FastAPI", "OpenAI", "React"],
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop",
    liveUrl: "#",
    githubUrl: "#",
    span: "col-span-1 md:col-span-2",
    height: "h-80",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-4">
            Featured Work
          </h2>
          <p className="text-4xl md:text-5xl font-bold">
            Projects I've Built
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className={`${project.span} group relative overflow-hidden rounded-2xl glass card-hover ${project.height}`}
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative h-full p-6 flex flex-col justify-end">
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-primary/20 text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
                  {project.title}
                  <ArrowUpRight className="h-5 w-5 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300" />
                </h3>
                
                <p className="text-muted-foreground mb-4 line-clamp-2">
                  {project.description}
                </p>

                <div className="flex gap-3">
                  <Button size="sm" className="gap-2" asChild>
                    <a href={project.liveUrl}>
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </a>
                  </Button>
                  <Button size="sm" variant="outline" className="gap-2" asChild>
                    <a href={project.githubUrl}>
                      <Github className="h-4 w-4" />
                      Code
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
