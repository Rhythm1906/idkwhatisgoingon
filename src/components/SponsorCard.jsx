import { motion } from "framer-motion";

export default function SponsorCard({
  title,
  logo,
  large = false,
}) {
  return (
    <motion.div
      className={`sponsor-card ${
        large ? "large-card" : ""
      }`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        ease: "easeOut",
      }}
      whileHover={{
        y: -8,
        scale: 1.03,
      }}
    >
      <img
        src={logo}
        alt={title}
        className="sponsor-logo"
      />

      <h3>{title}</h3>
    </motion.div>
  );
}