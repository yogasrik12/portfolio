import { motion } from "framer-motion";
import { HiOutlineBriefcase } from "react-icons/hi2";
import SectionHeading from "../components/SectionHeading";
import { experience } from "../data/resumeData";

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 px-5 sm:px-8">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          eyebrow="Journey"
          title="Internships & training"
          subtitle="Hands-on experience across cloud, generative AI, frontend, and IoT-adjacent mobile development."
        />

        <div className="relative pl-8 sm:pl-10">
          <div className="absolute left-3 sm:left-4 top-2 bottom-2 w-px bg-gradient-to-b from-gold via-teal to-transparent" />

          {experience.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: "easeOut" }}
              className="relative pb-10 last:pb-0"
            >
              <span className="absolute -left-8 sm:-left-10 top-1 w-6 h-6 rounded-full glass-panel stitched-border flex items-center justify-center text-gold-bright">
                <HiOutlineBriefcase size={13} />
              </span>

              <div className="glass-panel stitched-border rounded-2xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-ivory">
                    {item.role}
                  </h3>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-teal-bright px-2.5 py-1 rounded-full bg-teal/10">
                    {item.period}
                  </span>
                </div>
                <p className="text-gold-bright text-sm font-medium mb-2">{item.org}</p>
                <p className="text-muted text-sm leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
