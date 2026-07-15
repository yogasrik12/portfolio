import { motion } from "framer-motion";
import {
  HiOutlineCodeBracket,
  HiOutlineCommandLine,
  HiOutlineCircleStack,
  HiOutlineCloud,
  HiOutlineWrenchScrewdriver,
  HiOutlineServerStack,
} from "react-icons/hi2";
import SectionHeading from "../components/SectionHeading";
import { skillGroups, softSkills } from "../data/resumeData";

const groupIcons = {
  programming: HiOutlineCodeBracket,
  frontend: HiOutlineCommandLine,
  backend: HiOutlineServerStack,
  database: HiOutlineCircleStack,
  "devops-cloud": HiOutlineCloud,
  tools: HiOutlineWrenchScrewdriver,
};

function SkillBar({ name, level, delay }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm text-ivory">{name}</span>
        <span className="font-mono text-xs text-muted-dim">{level}%</span>
      </div>
      <div className="h-2 rounded-full bg-white/5 overflow-hidden relative">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-teal to-gold-bright relative"
        >
          <span className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white/80" />
        </motion.div>
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Capabilities"
          title="Skills, threaded together"
          subtitle="Programming fundamentals, full-stack web development, and the cloud tooling that ships it."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {skillGroups.map((group, gi) => {
            const Icon = groupIcons[group.id] ?? HiOutlineCodeBracket;
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: (gi % 2) * 0.1, ease: "easeOut" }}
                className="glass-panel stitched-border rounded-2xl p-6"
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold/20 to-teal/20 flex items-center justify-center text-gold-bright">
                    <Icon size={20} />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-ivory">
                    {group.label}
                  </h3>
                </div>
                <div className="space-y-4">
                  {group.skills.map((skill, si) => (
                    <SkillBar key={skill.name} {...skill} delay={si * 0.08} />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 glass-panel stitched-border rounded-2xl p-6"
        >
          <h3 className="font-display text-lg font-semibold text-ivory mb-4">
            Soft Skills
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {softSkills.map((skill) => (
              <span
                key={skill}
                className="px-3.5 py-2 rounded-full border border-border text-sm text-muted hover:text-ivory hover:border-gold/50 transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
