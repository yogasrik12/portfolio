import { motion } from "framer-motion";

export default function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-ink flex flex-col items-center justify-center"
    >
      <svg width="120" height="40" viewBox="0 0 120 40" fill="none">
        <motion.path
          d="M4 30 C 20 30, 20 8, 36 8 S 52 30, 68 30 S 84 8, 100 8 S 112 30, 116 30"
          stroke="#C9A227"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
        />
      </svg>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-4 font-mono text-xs tracking-[0.3em] uppercase text-muted"
      >
        threading the code
      </motion.p>
    </motion.div>
  );
}
