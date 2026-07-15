import { motion } from "framer-motion";
import { HiOutlineAcademicCap, HiOutlineMapPin, HiOutlineLanguage } from "react-icons/hi2";
import SectionHeading from "../components/SectionHeading";
import { education, languages, interests, personal } from "../data/resumeData";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" },
  }),
};

export default function About() {
  return (
    <section id="about" className="relative py-24 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="About Me"
          title="Where craft meets code"
          subtitle="A little about my background, education, and what drives the way I build."
        />

        <div className="grid lg:grid-cols-[1fr_1fr] gap-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="space-y-6"
          >
            <p className="text-muted leading-relaxed text-base sm:text-lg">
              I'm a Computer Science Engineering student at{" "}
              <span className="text-ivory font-medium">Kumaraguru College of Technology</span>,
              currently maintaining a CGPA of 8.71. My work spans full-stack web
              development with the MERN stack, cloud-native deployment pipelines, and
              exploratory work in machine learning &mdash; from route-optimized logistics
              dashboards to production-forecasting models.
            </p>
            <p className="text-muted leading-relaxed text-base sm:text-lg">
              Outside the editor, I like stitching traditional garments and reading
              classic Indian stories &mdash; habits that shaped how I think about
              interfaces: patient, detail-oriented, and built to hold together under
              real use. I'm based in {personal.location}.
            </p>

            <div className="flex items-center gap-2 text-muted font-mono text-sm">
              <HiOutlineMapPin className="text-teal-bright" size={18} />
              {personal.location}
            </div>

            <div>
              <div className="flex items-center gap-2 mb-3 text-ivory font-medium">
                <HiOutlineLanguage className="text-teal-bright" size={18} />
                Languages
              </div>
              <div className="flex flex-wrap gap-2">
                {languages.map((lang) => (
                  <span
                    key={lang.name}
                    className="px-3 py-1.5 rounded-full glass-panel font-mono text-xs text-ivory"
                  >
                    {lang.name} <span className="text-muted-dim">· {lang.level}</span>
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="text-ivory font-medium mb-3">Beyond the screen</div>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <span
                    key={interest}
                    className="px-3 py-1.5 rounded-full border border-border text-muted text-xs"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            custom={1}
          >
            <div className="flex items-center gap-2 mb-6 text-ivory font-medium">
              <HiOutlineAcademicCap className="text-gold-bright" size={20} />
              Education
            </div>

            <div className="relative pl-6 border-l border-border space-y-8">
              {education.map((edu, i) => (
                <motion.div
                  key={edu.id}
                  variants={fadeUp}
                  custom={i}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className="relative"
                >
                  <span className="absolute -left-[29px] top-1.5 w-3 h-3 rounded-full bg-gold-bright ring-4 ring-ink" />
                  <div className="glass-panel stitched-border rounded-2xl p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-ivory">
                        {edu.degree}
                      </h3>
                      <span className="font-mono text-xs text-teal-bright">{edu.duration}</span>
                    </div>
                    <p className="text-muted text-sm mt-1">{edu.institution}</p>
                    <p className="text-gold-bright text-sm mt-2 font-medium">{edu.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
