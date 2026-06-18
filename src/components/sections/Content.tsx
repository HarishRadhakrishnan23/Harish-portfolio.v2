import { motion } from "framer-motion";
import Section from "@/components/Section";
import { Reveal } from "@/lib/motion";
import { SKILLS, EXPERIENCE, EDUCATION, CERTS, PUBLICATIONS } from "@/content/profile";
import { matchesRole, type Role } from "@/content/roles";

export function About() {
  return (
    <Section id="about" eyebrow="The short version" title="About">
      <Reveal>
        <p className="max-w-3xl text-lg leading-relaxed text-ink-dim">
          I&apos;m an AI engineer currently building production automation at
          Emerson — agents and ML systems that run on live data, not just in a
          notebook. IEEE-published NLP researcher, AWS-certified (ML Associate
          + Cloud Practitioner), and most at home where machine learning meets
          the messy reality of deployment, scale, and the cloud.
        </p>
      </Reveal>
    </Section>
  );
}

export function Skills({ role }: { role: Role }) {
  const groups = SKILLS.filter((g) => matchesRole(g.roles, role));
  return (
    <Section id="skills" eyebrow="The toolkit" title="Skills">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {groups.map((g, i) => (
          <Reveal key={g.category} delay={i * 0.05}>
            <div className="card h-full">
              <h3 className="mb-3 text-base font-semibold text-accent">
                {g.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <span key={s} className="tag">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function ExperienceSection({ role }: { role: Role }) {
  const items = EXPERIENCE.filter((e) => matchesRole(e.roles, role));
  return (
    <Section id="experience" eyebrow="Where I've worked" title="Experience">
      <div className="space-y-5">
        {items.map((e, i) => (
          <Reveal key={e.company} delay={i * 0.05}>
            <motion.div layout className="card">
              <div className="mb-3 flex flex-col justify-between gap-1 md:flex-row md:items-start">
                <div>
                  <h3 className="text-lg font-semibold text-ink">{e.role}</h3>
                  <p className="text-ink-dim">{e.company}</p>
                </div>
                <span className="tag shrink-0">{e.duration}</span>
              </div>
              <ul className="space-y-1.5 text-sm leading-relaxed text-ink-dim">
                {e.points.map((pt, j) => (
                  <li key={j} className="flex gap-2">
                    <span className="text-accent">▸</span>
                    {pt}
                  </li>
                ))}
              </ul>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function EducationSection() {
  return (
    <Section id="education" eyebrow="Background" title="Education & credentials">
      <div className="grid gap-5 md:grid-cols-2">
        {EDUCATION.map((ed) => (
          <Reveal key={ed.title}>
            <div className="card h-full">
              <h3 className="text-lg font-semibold text-ink">{ed.title}</h3>
              <p className="mt-1 text-ink-dim">{ed.school}</p>
              <p className="mt-2 font-mono text-xs text-ink-faint">{ed.meta}</p>
              {ed.note && <p className="mt-1 font-semibold text-accent">{ed.note}</p>}
            </div>
          </Reveal>
        ))}
        <Reveal delay={0.05}>
          <div className="card h-full">
            <h3 className="mb-3 text-base font-semibold text-accent">
              Certifications
            </h3>
            <ul className="space-y-2.5">
              {CERTS.map((c) => (
                <li key={c.title} className="text-sm">
                  <p className="font-medium text-ink">{c.title}</p>
                  <p className="text-ink-faint">{c.meta}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="card h-full">
            <h3 className="mb-3 text-base font-semibold text-accent">
              Publications
            </h3>
            <ul className="space-y-2.5">
              {PUBLICATIONS.map((p) => (
                <li key={p.title} className="text-sm">
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-ink hover:text-accent hover:underline"
                  >
                    {p.title}
                  </a>
                  <p className="text-ink-faint">
                    {p.venue} · {p.date}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
