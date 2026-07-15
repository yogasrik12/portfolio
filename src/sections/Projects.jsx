import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { HiOutlineSquares2X2 } from "react-icons/hi2";
import SectionHeading from "../components/SectionHeading";
import { projects } from "../data/resumeData";

const accentStyles = {
  gold: {
    bg: "bg-gradient-to-br from-gold/15 to-transparent",
    text: "text-gold-bright",
    dot: "bg-gold-bright",
  },
  teal: {
    bg: "bg-gradient-to-br from-teal/15 to-transparent",
    text: "text-teal-bright",
    dot: "bg-teal-bright",
  },
};

function ProjectCard({ project, index }) {
  const accent = project.accent === "gold" ? "gold" : "teal";
  const styles = accentStyles[accent];

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: "easeOut" }}
      whileHover={{ y: -8 }}
      className="group glass-panel stitched-border rounded-2xl overflow-hidden flex flex-col"
    >
      <div className={`relative h-40 flex items-center justify-center overflow-hidden ${styles.bg}`}>
        <motion.div
          initial={{ scale: 1 }}
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.4 }}
          className="w-full h-full flex items-center justify-center"
        >
          <HiOutlineSquares2X2 className={`${styles.text} opacity-40`} size={56} />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent opacity-80" />
        <span
          className={`absolute top-3 right-3 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full glass-panel ${styles.text}`}
        >
          Project {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-display text-xl font-semibold text-ivory mb-2">
          {project.title}
        </h3>
        <p className="text-muted text-sm leading-relaxed mb-4">{project.description}</p>

        <ul className="space-y-1.5 mb-5">
          {project.features.slice(0, 3).map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-xs text-muted-dim">
              <span className={`mt-1.5 w-1 h-1 rounded-full ${styles.dot} shrink-0`} />
              {feature}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.tech.map((t) => (
            <span
              key={t}
              className="font-mono text-[10px] px-2 py-1 rounded-md bg-white/5 text-muted border border-border"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center gap-3 pt-4 border-t border-border">
          <motion.a
            whileHover={{ x: 2 }}
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ivory hover:text-gold-bright transition-colors"
          >
            <FiGithub size={15} />
            Code
          </motion.a>
          {project.demo ? (
            <motion.a
              whileHover={{ x: 2 }}
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-ivory hover:text-teal-bright transition-colors"
            >
              <FiExternalLink size={15} />
              Live Demo
            </motion.a>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-dim">
              <FiExternalLink size={15} />
              Demo coming soon
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Selected Work"
          title="Things I've built"
          subtitle="From logistics dashboards to cloud-native fitness apps — a look at how I turn ideas into working systems."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
