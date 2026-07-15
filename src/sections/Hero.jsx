import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HiArrowDown, HiOutlineDocumentArrowDown } from "react-icons/hi2";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { personal } from "../data/resumeData";

function useTypingEffect(words, { typingSpeed = 70, deletingSpeed = 40, pause = 1400 } = {}) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    if (subIndex === words[index].length + 1 && !deleting) {
      const timeout = setTimeout(() => setDeleting(true), pause);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && deleting) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(
      () => setSubIndex((prev) => prev + (deleting ? -1 : 1)),
      deleting ? deletingSpeed : typingSpeed
    );
    return () => clearTimeout(timeout);
  }, [subIndex, deleting, index, words, typingSpeed, deletingSpeed, pause]);

  useEffect(() => {
    const blinkTimeout = setInterval(() => setBlink((v) => !v), 500);
    return () => clearInterval(blinkTimeout);
  }, []);

  return { text: words[index].substring(0, subIndex), blink };
}

export default function Hero() {
  const { text } = useTypingEffect(personal.rotatingRoles);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 px-5 sm:px-8"
    >
      <div className="relative z-10 max-w-6xl mx-auto w-full grid md:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="section-eyebrow inline-flex items-center gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-teal-bright animate-pulse" />
            Available for internships &amp; opportunities
          </motion.span>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] font-semibold mt-5 text-ivory">
            Hi, I'm <span className="text-gradient-gold">{personal.name}</span>
            <br />
            <span className="text-muted font-normal text-2xl sm:text-3xl lg:text-4xl">
              I build{" "}
            </span>
            <span className="font-mono text-2xl sm:text-3xl lg:text-4xl text-teal-bright">
              {text}
              <span className="typing-cursor h-6 sm:h-8" />
            </span>
          </h1>

          <p className="mt-6 text-muted text-base sm:text-lg leading-relaxed max-w-xl">
            {personal.objective}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <motion.a
              whileHover={{ scale: 1.04, boxShadow: "0 0 30px rgba(201,162,39,0.35)" }}
              whileTap={{ scale: 0.97 }}
              href={personal.resumeFile}
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-gold to-gold-bright text-ink font-semibold text-sm"
            >
              <HiOutlineDocumentArrowDown size={18} />
              Download Resume
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass-panel stitched-border text-ivory font-medium text-sm"
            >
              <FiMail size={16} />
              Contact Me
            </motion.a>

            <div className="flex items-center gap-3 ml-1">
              {[
                { icon: <FiGithub size={18} />, href: personal.github, label: "GitHub" },
                { icon: <FiLinkedin size={18} />, href: personal.linkedin, label: "LinkedIn" },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  whileHover={{ y: -3, color: "#c9a227" }}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-11 h-11 rounded-full glass-panel flex items-center justify-center text-ivory"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.3 }}
          className="relative mx-auto"
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 rounded-full"
              style={{
                background:
                  "conic-gradient(from 0deg, #c9a227, #00b8a9, #e8c85a, #c9a227)",
                opacity: 0.35,
                filter: "blur(2px)",
              }}
            />
            <div className="absolute inset-0 rounded-full glass-panel stitched-border overflow-hidden flex items-center justify-center">
              <span className="font-display text-8xl text-muted select-none">
                {personal.initials}
              </span>
            </div>
          </div>
          <div className="absolute -bottom-4 -left-4 glass-panel stitched-border rounded-2xl px-4 py-3">
            <p className="font-mono text-xs text-teal-bright">CGPA</p>
            <p className="font-display text-xl font-semibold text-ivory">8.71</p>
          </div>
          <div className="absolute -top-4 -right-2 glass-panel stitched-border rounded-2xl px-4 py-3">
            <p className="font-mono text-xs text-gold-bright">Projects</p>
            <p className="font-display text-xl font-semibold text-ivory">5+</p>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
        }}
        aria-label="Scroll to About section"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-muted hover:text-gold-bright transition-colors"
      >
        <HiArrowDown size={22} />
      </motion.a>
    </section>
  );
}
