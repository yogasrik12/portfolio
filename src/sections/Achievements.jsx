import { motion } from "framer-motion";
import { HiOutlineTrophy } from "react-icons/hi2";
import SectionHeading from "../components/SectionHeading";
import { achievements } from "../data/resumeData";

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-24 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          eyebrow="Recognition"
          title="Achievements"
          subtitle="Milestones from hackathons and consistent academic performance."
        />

        <div className="grid sm:grid-cols-2 gap-6">
          {achievements.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
              whileHover={{ y: -6 }}
              className="glass-panel stitched-border rounded-2xl p-7 relative overflow-hidden"
            >
              <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-gold/10 blur-2xl" />
              <span className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold/20 to-teal/20 flex items-center justify-center text-gold-bright mb-5">
                <HiOutlineTrophy size={22} />
              </span>
              <h3 className="font-display text-xl font-semibold text-ivory mb-2">
                {item.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
