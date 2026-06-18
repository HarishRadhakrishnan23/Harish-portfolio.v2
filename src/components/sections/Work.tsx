import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Section from "@/components/Section";
import { PROJECTS } from "@/content/projects";
import { matchesRole, type Role } from "@/content/roles";
import { useTilt } from "@/hooks/useTilt";

function ProjectCard({ p }: { p: (typeof PROJECTS)[number] }) {
  const tilt = useTilt(5);
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      style={tilt.style}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      className="card group flex flex-col"
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="font-mono text-xs uppercase tracking-wider text-accent">
          {p.shipped}
        </span>
        {p.metric && <span className="tag">{p.metric}</span>}
      </div>
      <h3 className="mb-2 text-lg font-semibold leading-snug text-ink">
        {p.title}
      </h3>
      <p className="mb-4 flex-1 text-sm leading-relaxed text-ink-dim">{p.blurb}</p>
      <div className="mb-4 flex flex-wrap gap-2">
        {p.stack.map((s) => (
          <span key={s} className="tag">
            {s}
          </span>
        ))}
      </div>
      {p.link && (
        <a
          href={p.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
        >
          View work <ArrowUpRight size={15} />
        </a>
      )}
    </motion.article>
  );
}

export default function Work({ role }: { role: Role }) {
  const visible = PROJECTS.filter((p) => matchesRole(p.roles, role));
  return (
    <Section id="work" eyebrow="What I've shipped" title="Selected work">
      <motion.div layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
}
