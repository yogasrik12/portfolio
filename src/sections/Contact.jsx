import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { FiMail, FiPhone, FiGithub, FiLinkedin, FiSend } from "react-icons/fi";
import SectionHeading from "../components/SectionHeading";
import { personal } from "../data/resumeData";
import { EMAILJS_CONFIG } from "../utils/emailjs";

const contactItems = [
  { icon: FiMail, label: "Email", value: personal.email, href: `mailto:${personal.email}` },
  { icon: FiPhone, label: "Phone", value: personal.phone, href: `tel:${personal.phone.replace(/\s/g, "")}` },
  { icon: FiGithub, label: "GitHub", value: "yogasrik12", href: personal.github },
  { icon: FiLinkedin, label: "LinkedIn", value: "yogasri-k", href: personal.linkedin },
];

export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formRef.current) return;

    const isConfigured =
      EMAILJS_CONFIG.serviceId !== "YOUR_SERVICE_ID" &&
      EMAILJS_CONFIG.templateId !== "YOUR_TEMPLATE_ID" &&
      EMAILJS_CONFIG.publicKey !== "YOUR_PUBLIC_KEY";

    if (!isConfigured) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      await emailjs.sendForm(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        formRef.current,
        { publicKey: EMAILJS_CONFIG.publicKey }
      );
      setStatus("success");
      formRef.current.reset();
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative py-24 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's build something"
          subtitle="Open to internships, collaborations, and full-stack opportunities. Reach out and I'll get back to you."
          align="center"
        />

        <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-8">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {contactItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-4 glass-panel stitched-border rounded-2xl p-4 group hover:border-gold/40 transition-colors"
              >
                <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-gold/20 to-teal/20 flex items-center justify-center text-gold-bright shrink-0">
                  <item.icon size={18} />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted-dim">
                    {item.label}
                  </p>
                  <p className="text-ivory text-sm font-medium truncate group-hover:text-gold-bright transition-colors">
                    {item.value}
                  </p>
                </div>
              </a>
            ))}
          </motion.div>

          <motion.form
            ref={formRef}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="glass-panel stitched-border rounded-2xl p-6 sm:p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="user_name" className="block text-xs font-mono uppercase tracking-wider text-muted-dim mb-2">
                  Name
                </label>
                <input
                  id="user_name"
                  name="user_name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="w-full bg-white/5 border border-border rounded-lg px-4 py-2.5 text-sm text-ivory placeholder:text-muted-dim outline-none focus:border-gold/50 transition-colors"
                />
              </div>
              <div>
                <label htmlFor="user_email" className="block text-xs font-mono uppercase tracking-wider text-muted-dim mb-2">
                  Email
                </label>
                <input
                  id="user_email"
                  name="user_email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="w-full bg-white/5 border border-border rounded-lg px-4 py-2.5 text-sm text-ivory placeholder:text-muted-dim outline-none focus:border-gold/50 transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block text-xs font-mono uppercase tracking-wider text-muted-dim mb-2">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                required
                placeholder="What's this about?"
                className="w-full bg-white/5 border border-border rounded-lg px-4 py-2.5 text-sm text-ivory placeholder:text-muted-dim outline-none focus:border-gold/50 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-muted-dim mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                placeholder="Tell me about the opportunity or project..."
                className="w-full bg-white/5 border border-border rounded-lg px-4 py-2.5 text-sm text-ivory placeholder:text-muted-dim outline-none focus:border-gold/50 transition-colors resize-none"
              />
            </div>

            <motion.button
              type="submit"
              disabled={status === "sending"}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-gold to-gold-bright text-ink font-semibold text-sm disabled:opacity-60"
            >
              <FiSend size={16} />
              {status === "sending" ? "Sending..." : "Send Message"}
            </motion.button>

            {status === "success" && (
              <p className="text-teal-bright text-sm text-center">
                Message sent — thank you! I'll reply soon.
              </p>
            )}
            {status === "error" && (
              <p className="text-center text-sm text-gold-bright">
                Contact form isn't connected yet — add your EmailJS IDs in{" "}
                <code className="font-mono text-xs">src/utils/emailjs.js</code>, or email me
                directly at {personal.email}.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
