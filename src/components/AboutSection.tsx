import { motion } from "framer-motion";
import { Code2, Palette, Rocket, Users } from "lucide-react";

const highlights = [
  { icon: Code2, label: "Clean Code", value: "5+ Years" },
  { icon: Palette, label: "UI/UX Focus", value: "Pixel Perfect" },
  { icon: Rocket, label: "Projects", value: "50+" },
  { icon: Users, label: "Happy Clients", value: "30+" },
];

export const AboutSection = () => {
  return (
    <section id="about" className="py-24">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-4">
            About Me
          </h2>
          <p className="text-4xl md:text-5xl font-bold">
            Who I Am
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          {/* Avatar / Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto">
              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-3xl bg-primary/30 blur-3xl" />
              
              {/* Image Container */}
              <div className="relative w-full h-full rounded-3xl glass overflow-hidden border-2 border-primary/20">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
                <div className="w-full h-full flex items-center justify-center text-8xl">
                  👨‍💻
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -top-4 -right-4 w-16 h-16 rounded-2xl glass flex items-center justify-center text-2xl"
              >
                ⚛️
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="absolute -bottom-4 -left-4 w-16 h-16 rounded-2xl glass flex items-center justify-center text-2xl"
              >
                🚀
              </motion.div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              Hi! I'm <span className="text-foreground font-semibold">Harsh Chandra</span>, 
              a passionate Full Stack Developer with a love for creating elegant, 
              user-centric digital experiences. I specialize in building modern web 
              applications using cutting-edge technologies.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              When I'm not coding, you'll find me exploring new technologies, 
              contributing to open-source projects, or sharing knowledge with 
              the developer community. I believe in writing clean, maintainable 
              code that makes a real difference.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="glass p-4 rounded-xl text-center card-hover"
                >
                  <item.icon className="h-6 w-6 text-primary mx-auto mb-2" />
                  <p className="text-xl font-bold">{item.value}</p>
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
