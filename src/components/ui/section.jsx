import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function Reveal({ children, delay = 0, className }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

/**
 * A page section with a consistent heading.
 * `standalone` is set when the section is the whole page: it gets an h1 and
 * extra space below the fixed header.
 */
export function Section({ id, eyebrow, title, description, standalone, className, children }) {
  const Heading = standalone ? "h1" : "h2";

  return (
    <section
      id={id}
      className={cn(
        "relative py-20 md:py-28",
        standalone && "min-h-screen pt-32 md:pt-40",
        className
      )}
    >
      <div className="container-page">
        <Reveal className="mb-12 max-w-2xl md:mb-16">
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent-text">
            {eyebrow}
          </p>
          <Heading className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
            {title}
          </Heading>
          {description && <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">{description}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
