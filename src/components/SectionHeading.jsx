import { motion } from "framer-motion";

export function StitchDivider() {
  return (
    <svg className="stitch-divider" viewBox="0 0 400 28" preserveAspectRatio="none">
      <path className="stitch-path" d="M0 14 Q 25 2, 50 14 T 100 14 T 150 14 T 200 14 T 250 14 T 300 14 T 350 14 T 400 14" />
    </svg>
  );
}

export default function SectionHeading({ eyebrow, title, subtitle, align = "left" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`mb-12 ${align === "center" ? "text-center mx-auto max-w-2xl" : ""}`}
    >
      <span className="section-eyebrow">{eyebrow}</span>
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold mt-3 text-ivory">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-muted text-base sm:text-lg leading-relaxed">{subtitle}</p>}
      <div className={`mt-6 ${align === "center" ? "mx-auto w-40" : "w-32"}`}>
        <StitchDivider />
      </div>
    </motion.div>
  );
}
