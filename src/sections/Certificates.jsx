import { motion } from "framer-motion";
import { HiOutlineCheckBadge } from "react-icons/hi2";
import SectionHeading from "../components/SectionHeading";
import { certificates } from "../data/resumeData";

export default function Certificates() {
  return (
    <section id="certificates" className="relative py-24 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications"
          subtitle="Continuous learning across programming, cloud, databases, and software engineering practice."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certificates.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: "easeOut" }}
              whileHover={{ y: -4, borderColor: "rgba(201,162,39,0.4)" }}
              className="glass-panel stitched-border rounded-xl p-5 flex items-start gap-4"
            >
              <span className="shrink-0 w-10 h-10 rounded-lg bg-teal/10 flex items-center justify-center text-teal-bright">
                <HiOutlineCheckBadge size={20} />
              </span>
              <div>
                <h3 className="text-ivory font-medium text-sm leading-snug">{cert.title}</h3>
                <p className="text-muted-dim text-xs mt-1.5 font-mono">{cert.issuer}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
